const express = require("express");

const router = express.Router();

const {
  applyJobController,
  myApplicationsController,
  updateApplicationStatus,
  getAllApplicationsController,
} = require(
  "../controllers/applicationController"
);

const {
  protect,
} = require(
  "../middlewares/authMiddleware"
);

const {
  authorize,
} = require(
  "../middlewares/roleMiddleware"
);

/*
|--------------------------------------------------------------------------
| Apply Job
|--------------------------------------------------------------------------
*/
router.post(
  "/:jobId",
  protect,
  authorize("candidate"),
  applyJobController
);

/*
|--------------------------------------------------------------------------
| My Applications
|--------------------------------------------------------------------------
*/
router.get(
  "/my-applications",
  protect,
  authorize("candidate"),
  myApplicationsController
);

/*
|--------------------------------------------------------------------------
| Update Application Status
|--------------------------------------------------------------------------
*/
router.put(
  "/status/:id",
  protect,
  authorize("recruiter", "admin"),
  updateApplicationStatus
);

router.get(
  "/",
  protect,
  authorize(
    "recruiter",
    "admin"
  ),
  getAllApplicationsController
);

module.exports = router;