const express = require("express");
const { authenticate, authorize } = require("../../middleware/auth");
const asyncHandler = require("../../utils/asyncHandler");
const { User } = require("../../models");

const router = express.Router();

router.get(
  "/users",
  authenticate,
  authorize("admin"),
  asyncHandler(async (req, res) => {
    const users = await User.findAll({
      order: [["createdAt", "DESC"]],
    });

    res.json({
      success: true,
      data: users,
    });
  })
);

module.exports = router;
