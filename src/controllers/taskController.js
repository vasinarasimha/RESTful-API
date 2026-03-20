const { Task } = require("../models");
const AppError = require("../utils/appError");
const asyncHandler = require("../utils/asyncHandler");

const buildTaskWhere = (user) =>
  user.role === "admin" ? {} : { ownerId: user.id };

const listTasks = asyncHandler(async (req, res) => {
  const tasks = await Task.findAll({
    where: buildTaskWhere(req.user),
    order: [["createdAt", "DESC"]],
  });

  res.json({
    success: true,
    data: tasks,
  });
});

const createTask = asyncHandler(async (req, res) => {
  const task = await Task.create({
    title: req.body.title,
    description: req.body.description,
    status: req.body.status || "todo",
    ownerId: req.user.id,
  });

  res.status(201).json({
    success: true,
    message: "Task created successfully.",
    data: task,
  });
});

const getTask = asyncHandler(async (req, res) => {
  const task = await Task.findOne({
    where: {
      id: req.params.id,
      ...buildTaskWhere(req.user),
    },
  });

  if (!task) {
    throw new AppError("Task not found.", 404);
  }

  res.json({
    success: true,
    data: task,
  });
});

const updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findOne({
    where: {
      id: req.params.id,
      ...buildTaskWhere(req.user),
    },
  });

  if (!task) {
    throw new AppError("Task not found.", 404);
  }

  await task.update({
    title: req.body.title,
    description: req.body.description,
    status: req.body.status,
  });

  res.json({
    success: true,
    message: "Task updated successfully.",
    data: task,
  });
});

const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findOne({
    where: {
      id: req.params.id,
      ...buildTaskWhere(req.user),
    },
  });

  if (!task) {
    throw new AppError("Task not found.", 404);
  }

  await task.destroy();

  res.json({
    success: true,
    message: "Task deleted successfully.",
  });
});

module.exports = {
  listTasks,
  createTask,
  getTask,
  updateTask,
  deleteTask,
};
