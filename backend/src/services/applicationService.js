const Application = require(
  "../models/Application"
);

const createApplication = async (
  applicationData
) => {
  return await Application.create(
    applicationData
  );
};

const findExistingApplication = async (
  candidateId,
  jobId
) => {
  return await Application.findOne({
    candidate: candidateId,
    job: jobId,
  });
};

const getCandidateApplications = async (
  candidateId
) => {
  return await Application.find({
    candidate: candidateId,
  })
    .populate("job")
    .sort({ createdAt: -1 });
};

const getAllApplications = async () => {
  return await Application.find()
    .populate(
      "candidate",
      "name email"
    )
    .populate(
      "job",
      "title company"
    )
    .sort({ createdAt: -1 });
};

module.exports = {
  createApplication,
  findExistingApplication,
  getCandidateApplications,
  getAllApplications,
};