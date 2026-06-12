const express = require("express");

const router = express.Router();

const {
  createJobController,
  getAllJobsController,
  getJobByIdController,
  updateJobController,
  deleteJobController,
} = require("../controllers/jobController");

const {
  protect,
} = require("../middlewares/authMiddleware");

const {
  authorize,
} = require("../middlewares/roleMiddleware");

const {
  checkJobOwnership,
} = require("../middlewares/jobOwnershipMiddleware");

/*
|--------------------------------------------------------------------------
| Create Job
|--------------------------------------------------------------------------
*/
router.post(
  "/",
  protect,
  authorize("recruiter", "admin"),
  createJobController
);

/*
|--------------------------------------------------------------------------
| Get Jobs
|--------------------------------------------------------------------------
*/
router.get("/", getAllJobsController);

router.get("/:id", getJobByIdController);

/*
|--------------------------------------------------------------------------
| Update Job
|--------------------------------------------------------------------------
*/
router.put(
  "/:id",
  protect,
  authorize("recruiter", "admin"),
  checkJobOwnership,
  updateJobController
);

/*
|--------------------------------------------------------------------------
| Delete Job
|--------------------------------------------------------------------------
*/
router.delete(
  "/:id",
  protect,
  authorize("recruiter", "admin"),
  checkJobOwnership,
  deleteJobController
);

module.exports = router;