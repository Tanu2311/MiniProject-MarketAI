
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Campaign = require("./models/Campaign");
const authRoutes = require("./routes/authRoutes");
const authMiddleware = require("./middleware/authMiddleware");
const seoRoutes = require("./routes/seoRoutes");
const savedContentRoutes = require("./routes/savedContent.routes");
const app = express();
const aiContentRoutes = require("./routes/aiContent.routes");

// Middleware
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
  })
);

app.use(express.json());

// Authentication routes
app.use("/api/auth", authRoutes);
app.use("/api/seo", authMiddleware, seoRoutes);
app.use("/api/saved-content", authMiddleware, savedContentRoutes);
app.use("/api/ai-content", authMiddleware, aiContentRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Digital Marketing Dashboard API is running!",
  });
});

// Get campaigns belonging to logged-in user
app.get("/api/campaigns", authMiddleware, async (req, res) => {
  try {
    const campaigns = await Campaign.find({
      user: req.user.userId,
    }).sort({ createdAt: -1 });

    res.json(campaigns);
  } catch (error) {
    console.error("Fetch campaigns error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to fetch campaigns.",
    });
  }
});

// Create campaign for logged-in user
app.post("/api/campaigns", authMiddleware, async (req, res) => {
  try {
    const { name, platform, budget, status } = req.body;

    const campaignName = String(name || "").trim();
    const campaignPlatform = String(platform || "").trim();
    const campaignBudget = Number(budget);

    if (
      !campaignName ||
      !campaignPlatform ||
      budget === undefined ||
      budget === null ||
      budget === ""
    ) {
      return res.status(400).json({
        success: false,
        message: "Name, platform and budget are required.",
      });
    }

    if (!Number.isFinite(campaignBudget) || campaignBudget < 0) {
      return res.status(400).json({
        success: false,
        message: "Budget must be a valid non-negative number.",
      });
    }

    const campaignStatus = status || "Active";

    if (!["Active", "Paused", "Completed"].includes(campaignStatus)) {
      return res.status(400).json({
        success: false,
        message: "Invalid campaign status.",
      });
    }

    const campaign = await Campaign.create({
      user: req.user.userId,
      name: campaignName,
      platform: campaignPlatform,
      budget: campaignBudget,
      status: campaignStatus,
    });

    res.status(201).json({
      success: true,
      message: "Campaign created successfully.",
      campaign,
    });
  } catch (error) {
    console.error("Create campaign error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to create campaign.",
    });
  }
});

// Update a campaign owned by logged-in user
app.patch("/api/campaigns/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid campaign ID.",
      });
    }

    const updates = {};
    const { name, platform, budget, status } = req.body;

    if (name !== undefined) {
      if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
          success: false,
          message: "Campaign name cannot be empty.",
        });
      }
      updates.name = name.trim();
    }

    if (platform !== undefined) {
      if (typeof platform !== "string" || !platform.trim()) {
        return res.status(400).json({
          success: false,
          message: "Platform cannot be empty.",
        });
      }
      updates.platform = platform.trim();
    }

    if (budget !== undefined) {
      const numericBudget = Number(budget);

      if (!Number.isFinite(numericBudget) || numericBudget < 0) {
        return res.status(400).json({
          success: false,
          message: "Budget must be a valid non-negative number.",
        });
      }

      updates.budget = numericBudget;
    }

    if (status !== undefined) {
      if (!["Active", "Paused", "Completed"].includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid campaign status.",
        });
      }

      updates.status = status;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Provide at least one field to update.",
      });
    }

    const campaign = await Campaign.findOneAndUpdate(
      {
        _id: id,
        user: req.user.userId,
      },
      { $set: updates },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!campaign) {
      return res.status(404).json({
        success: false,
        message: "Campaign not found.",
      });
    }

    res.json({
      success: true,
      message: "Campaign updated successfully.",
      campaign,
    });
  } catch (error) {
    console.error("Update campaign error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to update campaign.",
    });
  }
});

// Delete a campaign owned by logged-in user
app.delete("/api/campaigns/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid campaign ID.",
      });
    }

    const deletedCampaign = await Campaign.findOneAndDelete({
      _id: id,
      user: req.user.userId,
    });

    if (!deletedCampaign) {
      return res.status(404).json({
        success: false,
        message: "Campaign not found.",
      });
    }

    res.json({
      success: true,
      message: "Campaign deleted successfully.",
    });
  } catch (error) {
    console.error("Delete campaign error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to delete campaign.",
    });
  }
});

// User-specific analytics
app.get("/api/analytics/summary", authMiddleware, async (req, res) => {
  try {
    const campaigns = await Campaign.find({
      user: req.user.userId,
    });

    const activeCampaigns = campaigns.filter(
      (campaign) => campaign.status === "Active"
    );

    const completedCampaigns = campaigns.filter(
      (campaign) => campaign.status === "Completed"
    );

    const pausedCampaigns = campaigns.filter(
      (campaign) => campaign.status === "Paused"
    );

    const totalBudget = campaigns.reduce(
      (total, campaign) => total + campaign.budget,
      0
    );

    const activeBudget = activeCampaigns.reduce(
      (total, campaign) => total + campaign.budget,
      0
    );

    res.json({
      success: true,
      totalCampaigns: campaigns.length,
      activeCampaigns: activeCampaigns.length,
      completedCampaigns: completedCampaigns.length,
      pausedCampaigns: pausedCampaigns.length,
      totalBudget,
      activeBudget,
    });
  } catch (error) {
    console.error("Analytics error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to fetch analytics.",
    });
  }
});

// Start server after MongoDB connects
const PORT = process.env.PORT || 5000;

if (!process.env.MONGODB_URI) {
  console.error("MONGODB_URI is missing from backend/.env");
  process.exit(1);
}

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected successfully");

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  });
