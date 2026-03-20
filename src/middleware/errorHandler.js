module.exports = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message =
    err.name === "SequelizeUniqueConstraintError"
      ? "Email already exists."
      : err.name === "SequelizeValidationError"
      ? err.errors.map((entry) => entry.message).join(", ")
      : err.message || "Internal server error";

  if (process.env.NODE_ENV !== "test") {
    console.error(err);
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};
