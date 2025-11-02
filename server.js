const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const config = require("./config");
const Feeding = require("./models/Feeding");

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(config.mongoURL)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("MongoDB Error:", err));

// Test API
app.get("/", (req, res) => {
  res.send("Aqua Backend Running ✅");
});

// Save feeding record
app.post("/api/feeding", async (req, res) => {
  try {
    const feed = new Feeding(req.body);
    await feed.save();
    res.status(201).json({ message: "Feeding schedule saved ✅" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all feeding records
app.get("/api/feeding", async (req, res) => {
  try {
    const data = await Feeding.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start Server
app.listen(5000, () => console.log("Server running at http://localhost:5000"));
