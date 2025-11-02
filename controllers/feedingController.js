const Feeding = require("../models/Feeding");

exports.createFeeding = async (req, res) => {
  try {
    const newFeed = new Feeding(req.body);
    await newFeed.save();
    res.status(201).json({ message: "Feeding saved" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getFeedings = async (req, res) => {
  try {
    const feeds = await Feeding.find();
    res.json(feeds);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
