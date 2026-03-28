const Test = require("../models/TestResult");

// SAVE RESULT
exports.saveResult = async (req, res) => {
  const result = await Test.create(req.body);
  res.json(result);
};

// GET USER RESULTS
exports.getResults = async (req, res) => {
  const results = await Test.find({ userId: req.params.userId });
  res.json(results);
};