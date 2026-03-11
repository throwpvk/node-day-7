const db = require("../config/database");

const Task = {
  // Lấy tất cả tasks
  async findAll() {
    const [rows] = await db.query(
      "SELECT * FROM tasks ORDER BY created_at DESC",
    );
    return rows;
  },

  // Tìm task theo id
  async findOne(id) {
    const [rows] = await db.query("SELECT * FROM tasks WHERE id = ?", [id]);
    return rows[0] || null;
  },

  // Tạo task mới
  async create(taskData) {
    const { title, completed = false } = taskData;
    const [result] = await db.query(
      "INSERT INTO tasks (title, completed) VALUES (?, ?)",
      [title, completed],
    );
    // Lấy lại task vừa tạo kèm id
    const newTask = await Task.findOne(result.insertId);
    return newTask;
  },

  // Cập nhật task
  async update(id, taskData) {
    const { title, completed } = taskData;
    const updatedAt = new Date();

    const [result] = await db.query(
      "UPDATE tasks SET title = ?, completed = ?, updated_at = ? WHERE id = ?",
      [title, completed, updatedAt, id],
    );
    return result.affectedRows;
  },

  // Xóa task
  async delete(id) {
    const [result] = await db.query("DELETE FROM tasks WHERE id = ?", [id]);
    return result.affectedRows;
  },
};

module.exports = Task;
