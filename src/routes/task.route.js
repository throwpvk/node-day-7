const express = require("express");
const router = express.Router();
const TaskController = require("../controllers/task.controller");
const authRequired = require("../middlewares/authRequired");

router.get("/", TaskController.getAll);
router.get("/:id", TaskController.getOne);
router.post("/", authRequired, TaskController.create);
router.put("/:id", authRequired, TaskController.update);
router.delete("/:id", authRequired, TaskController.delete);

module.exports = router;
