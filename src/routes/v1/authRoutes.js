const express = require("express");
const controller = require("../../controllers/authController");
const validate = require("../../middleware/validate");
const { authenticate } = require("../../middleware/auth");
const {
  registerValidator,
  loginValidator,
} = require("../../validators/authValidators");

const router = express.Router();

router.post("/register", registerValidator, validate, controller.register);
router.post("/login", loginValidator, validate, controller.login);
router.get("/me", authenticate, controller.getProfile);

module.exports = router;
