const db = require("../config/database");

const User = {
  async findByEmail(email) {
    const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [
      email,
    ]);
    return rows[0] || null;
  },

  async findById(id) {
    const [rows] = await db.query(
      "SELECT id, name, email, created_at FROM users WHERE id = ?",
      [id],
    );
    return rows[0] || null;
  },

  async create({ name, email, password }) {
    const [result] = await db.query(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [name, email, password],
    );
    return User.findById(result.insertId);
  },

  async search(q) {
    const [rows] = await db.query(
      "SELECT id, name, email FROM users WHERE email LIKE ?",
      [`%${q}%`],
    );
    return rows;
  },
};

module.exports = User;
