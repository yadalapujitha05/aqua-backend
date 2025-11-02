const mongoose = require("mongoose");

const FeedingSchema = new mongoose.Schema({
  feedTime: String,
  feedQty: Number,
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Feeding", FeedingSchema);
