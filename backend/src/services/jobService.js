const Job = require("../models/Job");

const createJob = async (jobData) => {
  return await Job.create(jobData);
};

const getAllJobs = async (
  keyword,
  location,
  page = 1,
  limit = 10
) => {
  const filter = {};

  if (keyword) {
    filter.title = {
      $regex: keyword,
      $options: "i",
    };
  }

  if (location) {
    filter.location = {
      $regex: location,
      $options: "i",
    };
  }

  const skip = (page - 1) * limit;

  const jobs = await Job.find(filter)
    .populate(
      "recruiter",
      "name email role"
    )
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const total =
    await Job.countDocuments(filter);

  return {
    jobs,
    total,
    page,
    pages: Math.ceil(
      total / limit
    ),
  };
};

const getJobById = async (id) => {
  return await Job.findById(id)
    .populate("recruiter", "name email role");
};

const updateJob = async (id, data) => {
  return await Job.findByIdAndUpdate(
    id,
    data,
    {
      new: true,
      runValidators: true,
    }
  );
};

const deleteJob = async (id) => {
  return await Job.findByIdAndDelete(id);
};

module.exports = {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob,
};