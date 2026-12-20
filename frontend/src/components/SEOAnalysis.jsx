
import React, { useState } from "react";
import {
  Search,
  CheckCircle,
  AlertTriangle,
  XCircle
} from "lucide-react";
import api from "../services/api";

export default function SEOAnalysis() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [aiRecommendations, setAiRecommendations] = useState([]);
  const [aiLoading, setAiLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);

  async function analyzeSEO() {
    if (!url.trim()) {
      alert("Please enter your website URL");
      return;
    }

    setLoading(true);
    setResult(null);
    setAiRecommendations([]);

    try {
      const response = await api.post("/seo/analyze", {
        url: url.trim(),
      });

      const data = response.data;

      if (!data.success) {
        throw new Error(data.message || "SEO analysis failed");
      }

      setResult({
        website: data.website,
        title: data.title,
        description: data.description,
        score: data.score,
        checks: data.checks,
        headings: data.headings,
        images: data.images,
        recommendations: data.recommendations,
        keywordAnalysis: data.keywordAnalysis,
      });

    } catch (error) {
      console.error("SEO analysis error:", error);

      alert(
        error.response?.data?.message ||
        error.message ||
        "Unable to analyze website. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  async function generateAIRecommendations() {
    if (!result) return;

    setAiLoading(true);
    setAiRecommendations([]);

    try {
      const response = await api.post("/seo/ai-recommendations", {
        website: result.website,
        title: result.title,
        description: result.description,
        headings: result.headings,
        checks: result.checks,
        keywordAnalysis: result.keywordAnalysis,
      });

      if (!response.data.success) {
        throw new Error(
          response.data.message || "AI recommendations failed."
        );
      }

      setAiRecommendations(response.data.recommendations || []);

    } catch (error) {
      console.error("AI SEO error:", error);

      alert(
        error.response?.data?.message ||
        error.message ||
        "Unable to generate AI recommendations."
      );
    } finally {
      setAiLoading(false);
    }
  }

  async function copyExampleCode(code, index) {
  try {
    await navigator.clipboard.writeText(code);
    setCopiedIndex(index);

    setTimeout(() => {
      setCopiedIndex(null);
    }, 2000);

  } catch (error) {
    console.error("Copy failed:", error);
    alert("Unable to copy code. Please copy it manually.");
  }
}

function getSEOPriority(issue) {
  const highPriority = [
    "Page Title",
    "Meta Description",
    "H1 Heading",
    "HTTPS Security"
  ];

  const mediumPriority = [
    "Image Alt Text",
    "Mobile Viewport"
  ];

  if (highPriority.includes(issue)) {
    return "High";
  }

  if (mediumPriority.includes(issue)) {
    return "Medium";
  }

  return "Low";
}
  return (
    <div className="seo-module">

      {/* Page Heading */}
      <div className="dashboard-heading">
        <div>
          <h1>SEO Analysis</h1>
          <p>Analyze your website's basic SEO health.</p>
        </div>
      </div>

      {/* Website URL Input */}
      <div className="dark-panel seo-input-panel">
        <h2>Website SEO Checker</h2>
        <p>Enter your website URL to check basic SEO elements.</p>

        <div className="seo-search-row">
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com"
          />

          <button
            className="orange-button"
            onClick={analyzeSEO}
            disabled={loading}
          >
            <Search size={18} />
            {loading ? "Analyzing..." : "Analyze Website"}
          </button>
        </div>
      </div>

      {/* Analysis Results */}
      {result && (
        <>

          {/* SEO Health Score */}
          <div className="dark-panel seo-score-panel">
            <div>
              <p>SEO Health Score</p>
              <h2>{result.score}/100</h2>
              <p>{result.website}</p>
            </div>

            <div
              className="seo-score-circle"
              style={{
                background: `conic-gradient(#ff7417 ${result.score * 3.6}deg, #303647 0deg)`
              }}
            >
              <div>{result.score}%</div>
            </div>
          </div>

          {/* SEO Checklist */}
          <div className="dark-panel seo-results">
            <h2>SEO Checklist</h2>

            {result.checks.map((check, index) => (
              <div className="seo-check" key={index}>
                {check.passed ? (
                  <CheckCircle color="#35d98c" />
                ) : (
                  <AlertTriangle color="#ff7417" />
                )}

                <div>
                  <strong>{check.name}</strong>
                  <p>{check.detail}</p>
                </div>
              </div>
            ))}
          </div>

          {/* SEO Recommendations */}
          <div className="dark-panel seo-results">
            <h2>SEO Recommendations</h2>

            {result.checks.filter(check => !check.passed).length === 0 ? (
              <p>Great! All basic SEO checks passed.</p>
            ) : (
              result.checks
                .filter(check => !check.passed)
                .map((check, index) => {

                  const recommendations = {
                    "Page Title": {
                      title: "Improve Page Title",
                      detail:
                        "Create a unique and descriptive title of around 30–60 characters. Include your main keyword naturally."
                    },

                    "Meta Description": {
                      title: "Add Meta Description",
                      detail:
                        "Write a unique description of around 50–160 characters explaining your page content and encouraging visitors to click."
                    },

                    "H1 Heading": {
                      title: "Add an H1 Heading",
                      detail:
                        "Add one clear H1 heading that describes the main topic of your webpage. Include your primary keyword naturally."
                    },

                    "Image Alt Text": {
                      title: "Improve Image Alt Text",
                      detail:
                        "Add meaningful alt text to informative images. Describe what each image shows so search engines and screen readers can understand it."
                    },

                    "Mobile Viewport": {
                      title: "Add Mobile Viewport",
                      detail:
                        "Add a viewport meta tag in your HTML head: width=device-width, initial-scale=1. This helps your website display correctly on mobile devices."
                    },

                    "HTTPS Security": {
                      title: "Enable HTTPS Security",
                      detail:
                        "Configure an SSL/TLS certificate and redirect HTTP traffic to HTTPS to secure your website."
                    },

                    "Canonical URL": {
                      title: "Add a Canonical URL",
                      detail:
                        "Add a canonical link tag in your HTML head pointing to the preferred URL of this page to help prevent duplicate URL issues."
                    }
                  };

                  const recommendation = recommendations[check.name];

                  return (
                    <div className="seo-check" key={index}>
                      <XCircle color="#ff5365" size={21} />

                      <div>
                        <strong>
                          {recommendation?.title || `Improve ${check.name}`}
                        </strong>

                        <p>
                          {recommendation?.detail || check.detail}
                        </p>
                      </div>
                    </div>
                  );
                })
            )}

            {/* Generate AI Recommendations Button */}
            <div className="seo-ai-button-wrapper">
              <button
                className="orange-button"
                onClick={generateAIRecommendations}
                disabled={aiLoading}
              >
                {aiLoading
                  ? "Generating AI Suggestions..."
                  : "Generate AI Recommendations"}
              </button>
            </div>

            {/* Gemini AI Results */}
            {aiRecommendations.length > 0 && (
              <div className="seo-ai-results">
                <h3>Gemini AI Recommendations</h3>

                {aiRecommendations.map((item, index) => (
                  <div className="seo-check" key={index}>
                    <CheckCircle color="#ffad42" size={21} />

                    <div>
                      <strong>{item.title || "SEO Improvement"}</strong>

                      {item.issue && (
                        <p>
                          <strong>Issue: </strong>
                          {item.issue}
                        </p>
                      )}

                      <p>{item.detail}</p>

                      {item.example && (
  <div className="seo-example-box">
    <strong>Example Code</strong>

    <pre>
      <code>{item.example}</code>
    </pre>

    <button
      className="orange-button seo-copy-button"
      onClick={() => copyExampleCode(item.example, index)}
    >
      {copiedIndex === index ? "Copied!" : "Copy Code"}
    </button>
  </div>
)}
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>
        </>
      )}

    </div>
  );
}
