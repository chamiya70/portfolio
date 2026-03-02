const express = require("express");
const router = express.Router();
const Message = require("../models/Message");

router.post("/", async (req, res) => {
  console.log("Incoming request body:", req.body);

  try {
    const { name, email, message } = req.body;

    // Validate input
    if (!name || !email || !message) {
      console.log("Validation failed");
      return res.status(400).json({ error: "All fields are required" });
    }

    // Create new message
    const newMessage = new Message({
      name,
      email,
      message,
    });

    // Save to database
    await newMessage.save();

    console.log("Message saved to MongoDB successfully");

    return res.status(200).json({
      message: "Message saved successfully!",
    });

  } catch (error) {
    console.error("Server error:", error);
    return res.status(500).json({
      error: "Internal server error",
    });
  }
});

module.exports = router;