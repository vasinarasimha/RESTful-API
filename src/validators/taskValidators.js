const { body } = require("express-validator");
const { cleanString } = require("../utils/sanitize");

const taskValidator = [
  body("title")
    .customSanitizer(cleanString)
    .notEmpty()
    .withMessage("Title is required.")
    .isLength({ min: 3, max: 120 })
    .withMessage("Title must be between 3 and 120 characters."),
  body("description")
    .optional({ nullable: true })
    .customSanitizer(cleanString)
    .isLength({ max: 1000 })
    .withMessage("Description must be under 1000 characters."),
  body("status")
    .optional()
    .isIn(["todo", "in-progress", "done"])
    .withMessage("Status must be todo, in-progress, or done."),
];

module.exports = {
  taskValidator,
};
