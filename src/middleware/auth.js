const jwt = require("jsonwebtoken");
const { jwtSecret } = require("../config/env");
const { User } = require("../models");
const AppError = require("../utils/appError");
const asyncHandler = require("../utils/asyncHandler");

const authenticate = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ")
    ? authHeader.split(" ")[1]
    : null;

  if (!token) {
    throw new AppError("Authentication token is required.", 401);
  }

  const decoded = jwt.verify(token, jwtSecret);
  const user = await User.findByPk(decoded.userId);

  if (!user) {
    throw new AppError("User not found.", 401);
  }

  req.user = user;
  next();
});

const authorize = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return next(new AppError("You are not allowed to access this resource.", 403));
  }

  next();
};

module.exports = {
  authenticate,
  authorize,
};
