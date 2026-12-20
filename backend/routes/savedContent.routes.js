
const express = require("express");
const mongoose = require("mongoose");
const SavedContent = require("../models/savedContent.model");

const router = express.Router();

// Save generated content
router.post("/", async (req, res) => {
  try {
    const {
      product,
      platform,
      contentType,
      audience,
      goal,
      tone,
      content,
    } = req.body;

    if (
      !String(product || "").trim() ||
      !String(platform || "").trim() ||
      !String(contentType || "").trim() ||
      !String(content || "").trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Required content details are missing.",
      });
    }

    const savedContent = await SavedContent.create({
      user: req.user.userId,
      product,
      platform,
      contentType,
      audience,
      goal,
      tone,
      content,
    });

    res.status(201).json({
      success: true,
      message: "Content saved successfully.",
      savedContent,
    });
  } catch (error) {
    console.error("Save content error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to save content.",
    });
  }
});

// Get logged-in user's saved content
router.get("/", async (req, res) => {
  try {
    const contents = await SavedContent.find({
      user: req.user.userId,
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      contents,
    });
  } catch (error) {
    console.error("Fetch saved content error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to fetch saved content.",
    });
  }
});

// Delete saved content belonging to logged-in user
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid content ID.",
      });
    }

    const deletedContent = await SavedContent.findOneAndDelete({
      _id: id,
      user: req.user.userId,
    });

    if (!deletedContent) {
      return res.status(404).json({
        success: false,
        message: "Saved content not found.",
      });
    }

    res.json({
      success: true,
      message: "Saved content deleted successfully.",
    });
  } catch (error) {
    console.error("Delete content error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to delete saved content.",
    });
  }
});


// Update saved content
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { content } = req.body;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid content ID.",
      });
    }

    if (!String(content || "").trim()) {
      return res.status(400).json({
        success: false,
        message: "Content cannot be empty.",
      });
    }

    const updatedContent = await SavedContent.findOneAndUpdate(
      {
        _id: id,
        user: req.user.userId,
      },
      {
        $set: { content: content.trim() },
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedContent) {
      return res.status(404).json({
        success: false,
        message: "Saved content not found.",
      });
    }

    res.json({
      success: true,
      message: "Content updated successfully.",
      savedContent: updatedContent,
    });
  } catch (error) {
    console.error("Update content error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to update content.",
    });
  }
});

module.exports = router;

