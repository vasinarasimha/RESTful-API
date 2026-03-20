const express = require("express");
const controller = require("../../controllers/taskController");
const { authenticate } = require("../../middleware/auth");
const validate = require("../../middleware/validate");
const { taskValidator } = require("../../validators/taskValidators");

const router = express.Router();

router.use(authenticate);
router.get("/", controller.listTasks);
router.post("/", taskValidator, validate, controller.createTask);
router.get("/:id", controller.getTask);
router.put("/:id", taskValidator, validate, controller.updateTask);
router.delete("/:id", controller.deleteTask);

module.exports = router;
