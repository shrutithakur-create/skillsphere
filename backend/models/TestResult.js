const mongoose = require("mongoose");

const testSchema = new mongoose.Schema({
  userId: String,
  skill: String,
  score: Number
}, { timestamps: true });

module.exports = mongoose.model("TestResult", testSchema);