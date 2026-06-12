const Job = require("../models/Job");
const Application = require("../models/Application");

const getDashboardStats = async (req, res) => {
  try {
    const recruiterId = req.user.id;

    const jobs = await Job.find({
      recruiter: recruiterId,
    });

    const jobIds = jobs.map((job) => job._id);

    const totalJobs = jobs.length;

    const totalApplications =
      await Application.countDocuments({
        job: { $in: jobIds },
      });

    const shortlisted =
      await Application.countDocuments({
        job: { $in: jobIds },
        status: "shortlisted",
      });

    const rejected =
      await Application.countDocuments({
        job: { $in: jobIds },
        status: "rejected",
      });

    const hired =
      await Application.countDocuments({
        job: { $in: jobIds },
        status: "hired",
      });

    res.status(200).json({
      success: true,
      data: {
        totalJobs,
        totalApplications,
        shortlisted,
        rejected,
        hired,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
};