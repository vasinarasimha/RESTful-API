const bcrypt = require("bcryptjs");
const { User } = require("../models");
const AppError = require("../utils/appError");
const asyncHandler = require("../utils/asyncHandler");
const { signToken } = require("../services/tokenService");

const formatAuthResponse = (user) => ({
  user: {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  },
  token: signToken(user),
});

const register = asyncHandler(async (req, res) => {
  const existingUser = await User.findOne({
    where: { email: req.body.email },
  });

  if (existingUser) {
    throw new AppError("User with this email already exists.", 409);
  }

  const hashedPassword = await bcrypt.hash(req.body.password, 10);

  const user = await User.create({
    name: req.body.name,
    email: req.body.email,
    password: hashedPassword,
    role: "user",
  });

  res.status(201).json({
    success: true,
    message: "Registration successful.",
    data: formatAuthResponse(user),
  });
});

const login = asyncHandler(async (req, res) => {
  const user = await User.scope("withPassword").findOne({
    where: { email: req.body.email },
  });

  if (!user) {
    throw new AppError("Invalid email or password.", 401);
  }

  const isMatch = await bcrypt.compare(req.body.password, user.password);

  if (!isMatch) {
    throw new AppError("Invalid email or password.", 401);
  }

  res.json({
    success: true,
    message: "Login successful.",
    data: formatAuthResponse(user),
  });
});

const getProfile = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    data: {
      id: req.user.id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
    },
  });
});

module.exports = {
  register,
  login,
  getProfile,
};
