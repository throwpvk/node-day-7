const db = require("../config/database");

const RefreshToken = {
  async create({ userId, token, expiresAt }) {
    await db.query(
      "INSERT INTO refresh_tokens (user_id, token, expires_at) VALUES (?, ?, ?)",
      [userId, token, expiresAt],
    );
  },

  async findByToken(token) {
    const [rows] = await db.query(
      "SELECT * FROM refresh_tokens WHERE token = ?",
      [token],
    );
    return rows[0] || null;
  },

  async deleteByToken(token) {
    await db.query("DELETE FROM refresh_tokens WHERE token = ?", [token]);
  },

  async deleteAllByUserId(userId) {
    await db.query("DELETE FROM refresh_tokens WHERE user_id = ?", [userId]);
  },
};

module.exports = RefreshToken;
