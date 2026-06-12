const Application = require(
  "../models/Application"
);

const {
  createApplication,
  findExistingApplication,
  getCandidateApplications,
  getAllApplications,
} = require(
  "../services/applicationService"
);

/*
|--------------------------------------------------------------------------
| Apply Job
|--------------------------------------------------------------------------
*/
const applyJobController = async (
  req,
  res
) => {
  try {
    const { jobId } = req.params;

    const existingApplication =
      await findExistingApplication(
        req.user.id,
        jobId
      );

    if (existingApplication) {
      return res.status(400).json({
        success: false,
        message:
          "Already applied for this job",
      });
    }

    const application =
      await createApplication({
        candidate: req.user.id,
        job: jobId,
      });

    res.status(201).json({
      success: true,
      message:
        "Application submitted successfully",
      data: application,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/*
|--------------------------------------------------------------------------
| My Applications
|--------------------------------------------------------------------------
*/
const myApplicationsController =
  async (req, res) => {
    try {
      const applications =
        await getCandidateApplications(
          req.user.id
        );

      res.status(200).json({
        success: true,
        count: applications.length,
        data: applications,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };

/*
|--------------------------------------------------------------------------
| Update Application Status
|--------------------------------------------------------------------------
*/
const updateApplicationStatus =
  async (req, res) => {
    try {
      const { status } = req.body;

      const application =
        await Application.findByIdAndUpdate(
          req.params.id,
          {
            status,
          },
          {
            new: true,
            runValidators: true,
          }
        )
          .populate(
            "candidate",
            "name email"
          )
          .populate(
            "job",
            "title company"
          );

      if (!application) {
        return res.status(404).json({
          success: false,
          message:
            "Application not found",
        });
      }

      res.status(200).json({
        success: true,
        message:
          "Application status updated successfully",
        data: application,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };

const getAllApplicationsController =
  async (req, res) => {
    try {
      const applications =
        await getAllApplications();

      res.status(200).json({
        success: true,
        count:
          applications.length,
        data: applications,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };

module.exports = {
  applyJobController,
  myApplicationsController,
  updateApplicationStatus,
  getAllApplicationsController,
};