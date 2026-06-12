const express = require("express");

const router = express.Router();

const {
  register,
  login,
  getMe,
} = require("../controllers/authController");

const {
  protect,
} = require("../middlewares/authMiddleware");

const {
  registerValidator,
} = require("../validators/authValidator");

const validate = require(
  "../middlewares/validationMiddleware"
);

/*
|--------------------------------------------------------------------------
| Auth Routes
|--------------------------------------------------------------------------
*/

router.post(
  "/register",
  registerValidator,
  validate,
  register
);

router.post("/login", login);

router.get(
  "/me",
  protect,
  getMe
);

module.exports = router;