const Job = require("../models/Job");

// GET ALL JOBS
exports.getJobs = async (req, res) => {
  const jobs = await Job.find();
  res.json(jobs);
};

// ADD JOB
exports.addJob = async (req, res) => {
  const job = await Job.create(req.body);
  res.json(job);
};