const { body } = require("express-validator");
const { cleanString } = require("../utils/sanitize");

const registerValidator = [
  body("name")
    .customSanitizer(cleanString)
    .notEmpty()
    .withMessage("Name is required.")
    .isLength({ min: 2, max: 50 })
    .withMessage("Name must be between 2 and 50 characters."),
  body("email")
    .customSanitizer((value) => cleanString(value).toLowerCase())
    .isEmail()
    .withMessage("A valid email is required."),
  body("password")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters long.")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/)
    .withMessage("Password must include uppercase, lowercase, and a number."),
];

const loginValidator = [
  body("email")
    .customSanitizer((value) => cleanString(value).toLowerCase())
    .isEmail()
    .withMessage("A valid email is required."),
  body("password").notEmpty().withMessage("Password is required."),
];

module.exports = {
  registerValidator,
  loginValidator,
};
