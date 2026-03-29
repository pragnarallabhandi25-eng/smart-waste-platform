const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema({
  foodType: String,
  quantity: String,
  location: String,
  status: { type: String, default: "pending" }
}, { timestamps: true });

module.exports = mongoose.model("Donation", donationSchema); // ✅ FIXED