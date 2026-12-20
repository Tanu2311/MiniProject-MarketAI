
const express = require("express");
const router = express.Router();

const MODEL_FALLBACKS = [
  "gemini-3.8-flash",
  "gemini-3.5-flash-lite",
];

router.post("/generate", async (req, res) => {
  try {
    const { product, audience, goal, tone, contentType } = req.body;

    // Validate input
    if (typeof product !== "string" || !product.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid product or business name.",
      });
    }

    if (product.trim().length > 200) {
      return res.status(400).json({
        success: false,
        message: "Product information must be under 200 characters.",
      });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        success: false,
        message: "Gemini API key is not configured in the backend.",
      });
    }

    const productName = product.trim();
    const targetAudience =
      typeof audience === "string" && audience.trim()
        ? audience.trim().slice(0, 300)
        : "General audience";

    const campaignGoal = goal || "Increase Engagement";
    const contentTone = tone || "Professional";
    const selectedContentType = contentType || "Social Media Caption";

    // Initialize Gemini
    const { GoogleGenAI } = await import("@google/genai");

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    const prompt = `
You are an expert digital marketing strategist and professional copywriter.

Create three unique marketing drafts for the following product.

Product / Business: ${productName}
Target Audience: ${targetAudience}
Campaign Goal: ${campaignGoal}
Tone: ${contentTone}
Content Type: ${selectedContentType}

IMPORTANT RULES:
- Understand the product before writing.
- Never invent prices, discounts, statistics, certifications or features.
- Keep the content relevant to the actual product.
- Avoid generic and repetitive marketing language.
- Make all three platform drafts different.
- Follow the selected content type and tone.

INSTAGRAM:
Write an engaging caption with a strong hook, relevant emojis,
a natural call to action and 3-6 relevant hashtags.

FACEBOOK:
Write a conversational advertisement with product benefits,
useful context and a natural call to action.

LINKEDIN:
Write a professional post connecting the product to a relevant
business need. End with a meaningful question or call to action.

Return only valid JSON with these three string properties:
Instagram, Facebook, LinkedIn.

All three properties must contain non-empty content.
`;

    const responseSchema = {
      type: "OBJECT",
      properties: {
        Instagram: { type: "STRING" },
        Facebook: { type: "STRING" },
        LinkedIn: { type: "STRING" },
      },
      required: ["Instagram", "Facebook", "LinkedIn"],
    };

    // Try alternative models if a model is unavailable
    let response;
    let selectedModel;
    let lastModelError;

    for (const model of MODEL_FALLBACKS) {
      try {
        console.log(`Trying Gemini model: ${model}`);

        response = await ai.models.generateContent({
          model,
          contents: prompt,
          config: {
            responseMimeType: "application/json",
            responseSchema,
            temperature: 0.8,
            maxOutputTokens: 3000,
          },
        });

        selectedModel = model;
        break;
      } catch (modelError) {
        lastModelError = modelError;

        const status = modelError.status || modelError.statusCode;

        console.error(
          `Gemini model ${model} failed:`,
          status,
          modelError.message
        );

        // Try the next model for unavailable or overloaded models
const shouldTryNextModel =
  status === 404 ||
  status === 429 ||
  status === 500 ||
  status === 502 ||
  status === 503 ||
  status === 504;

if (!shouldTryNextModel) {
  throw modelError;
}
      }
    }

    if (!response) {
      throw lastModelError || new Error("No Gemini model is available.");
    }

    console.log(`Gemini generation successful using: ${selectedModel}`);

    // Parse response
    let responseText = response.text;

    if (!responseText) {
      throw new Error("Gemini returned an empty response.");
    }

    responseText = responseText
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/\s*```$/, "")
      .trim();

    const generated = JSON.parse(responseText);

    const platforms = ["Instagram", "Facebook", "LinkedIn"];

    for (const platform of platforms) {
      if (
        typeof generated[platform] !== "string" ||
        !generated[platform].trim()
      ) {
        throw new Error(`Invalid ${platform} content received.`);
      }
    }

    return res.status(200).json({
      success: true,
      message: "AI content generated successfully.",
      model: selectedModel,
      contents: {
        Instagram: generated.Instagram.trim(),
        Facebook: generated.Facebook.trim(),
        LinkedIn: generated.LinkedIn.trim(),
      },
    });

  } catch (error) {
    const status = error.status || error.statusCode;

    console.error("Gemini generation error:", {
      status,
      message: error.message,
    });

    if (status === 429) {
      return res.status(429).json({
        success: false,
        message: "Gemini request limit reached. Please try again later.",
      });
    }
    if (status === 503 || status === 502 || status === 504) {
  return res.status(503).json({
    success: false,
    message:
      "Gemini is temporarily unavailable. Please try generating content again.",
  });
}

    if (status === 401 || status === 403) {
      return res.status(502).json({
        success: false,
        message: "Gemini API authentication failed. Check your API key and permissions.",
      });
    }

    if (status === 404) {
      return res.status(502).json({
        success: false,
        message: "All configured Gemini models are unavailable for this API key. Check the available models in Google AI Studio.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to generate AI content. Please check the backend terminal.",
    });
  }
});

module.exports = router;
