const {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob,
} = require("../services/jobService");

/*
|--------------------------------------------------------------------------
| Create Job
|--------------------------------------------------------------------------
*/
const createJobController = async (req, res) => {
  try {
    const {
      title,
      company,
      location,
      salary,
      description,
    } = req.body;

    const job = await createJob({
      title,
      company,
      location,
      salary,
      description,
      recruiter: req.user.id,
    });

    res.status(201).json({
      success: true,
      data: job,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/*
|--------------------------------------------------------------------------
| Get All Jobs
|--------------------------------------------------------------------------
*/
const getAllJobsController = async (
  req,
  res
) => {
  try {
    const {
      keyword,
      location,
      page = 1,
      limit = 10,
    } = req.query;

    const result =
      await getAllJobs(
        keyword,
        location,
        Number(page),
        Number(limit)
      );

    res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/*
|--------------------------------------------------------------------------
| Get Single Job
|--------------------------------------------------------------------------
*/
const getJobByIdController = async (req, res) => {
  try {
    const job = await getJobById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    res.status(200).json({
      success: true,
      data: job,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/*
|--------------------------------------------------------------------------
| Update Job
|--------------------------------------------------------------------------
*/
const updateJobController = async (req, res) => {
  try {
    const job = await updateJob(
      req.params.id,
      req.body
    );

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    res.status(200).json({
      success: true,
      data: job,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/*
|--------------------------------------------------------------------------
| Delete Job
|--------------------------------------------------------------------------
*/
const deleteJobController = async (req, res) => {
  try {
    const job = await deleteJob(
      req.params.id
    );

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Job deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createJobController,
  getAllJobsController,
  getJobByIdController,
  updateJobController,
  deleteJobController,
};