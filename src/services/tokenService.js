const jwt = require("jsonwebtoken");
const { jwtExpiresIn, jwtSecret } = require("../config/env");

const signToken = (user) =>
  jwt.sign({ userId: user.id, role: user.role }, jwtSecret, {
    expiresIn: jwtExpiresIn,
  });

module.exports = {
  signToken,
};
