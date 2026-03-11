const Task = require("../models/task.model");

const TaskController = {
  // GET /task
  async getAll(req, res, next) {
    try {
      const task = await Task.findAll();
      res.success(task);
    } catch (err) {
      next(err);
    }
  },

  // GET /task/:id
  async getOne(req, res, next) {
    try {
      const task = await Task.findOne(req.params.id);
      if (!task) return res.error(404, "Task not found");
      res.success(task);
    } catch (err) {
      next(err);
    }
  },

  // POST /task
  async create(req, res, next) {
    try {
      const task = await Task.create(req.body);
      res.success(task, 201);
    } catch (err) {
      next(err);
    }
  },

  // PUT /task/:id
  async update(req, res, next) {
    try {
      const affectedRows = await Task.update(req.params.id, req.body);
      if (affectedRows === 0) return res.error(404, "Task not found");
      const task = await Task.findOne(req.params.id);
      res.success(task);
    } catch (err) {
      next(err);
    }
  },

  // DELETE /task/:id
  async delete(req, res, next) {
    try {
      const affectedRows = await Task.delete(req.params.id);
      if (affectedRows === 0) return res.error(404, "Task not found");
      res.success({ message: "Task deleted successfully" });
    } catch (err) {
      next(err);
    }
  },
};

module.exports = TaskController;
