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
    const { title, completed = false, user_id } = taskData;
    const [result] = await db.query(
      "INSERT INTO tasks (title, completed, user_id) VALUES (?, ?, ?)",
      [title, completed, user_id],
    );
    // Lấy lại task vừa tạo kèm id
    const newTask = await Task.findOne(result.insertId);
    return newTask;
  },

  // Cập nhật task
  async update(id, taskData, userId) {
    const { title, completed } = taskData;
    const updatedAt = new Date();

    const [result] = await db.query(
      "UPDATE tasks SET title = ?, completed = ?, updated_at = ? WHERE id = ? AND user_id = ?",
      [title, completed, updatedAt, id, userId],
    );
    return result.affectedRows;
  },

  // Xóa task
  async destroy(id, userId) {
    const [result] = await db.query(
      "DELETE FROM tasks WHERE id = ? AND user_id = ?",
      [id, userId],
    );
    return result.affectedRows;
  },
};

module.exports = Task;
