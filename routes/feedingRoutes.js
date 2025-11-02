const express = require("express");
const router = express.Router();
const { createFeeding, getFeedings } = require("../controllers/feedingController");

router.get("/", (req, res) => {
  res.json({ message: "Feeding API running" });
});

router.post("/", createFeeding);
router.get("/all", getFeedings);

module.exports = router;
