const sequelize = require("../config/database");
const User = require("./user");
const Task = require("./task");

User.hasMany(Task, {
  foreignKey: "ownerId",
  as: "tasks",
  onDelete: "CASCADE",
});

Task.belongsTo(User, {
  foreignKey: "ownerId",
  as: "owner",
});

module.exports = {
  sequelize,
  User,
  Task,
};
