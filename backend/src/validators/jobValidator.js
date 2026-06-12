const { body } = require("express-validator");

const createJobValidator = [
  body("title")
    .notEmpty()
    .withMessage("Title is required"),

  body("company")
    .notEmpty()
    .withMessage("Company is required"),

  body("location")
    .notEmpty()
    .withMessage("Location is required"),

  body("salary")
    .isNumeric()
    .withMessage("Salary must be numeric"),

  body("description")
    .notEmpty()
    .withMessage("Description is required"),
];

module.exports = {
  createJobValidator,
};