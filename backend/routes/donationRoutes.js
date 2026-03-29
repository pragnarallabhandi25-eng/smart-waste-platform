const router = require("express").Router();
const Donation = require("../models/Donation");

// CREATE DONATION
router.post("/", async (req, res) => {
  try {
    const donation = await Donation.create(req.body);
    res.json(donation);
  } catch (err) {
    res.status(500).json(err);
  }
});

// GET ALL DONATIONS
router.get("/", async (req, res) => {
  try {
    const donations = await Donation.find().sort({ createdAt: -1 });
    res.json(donations);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;