const db = require("../config/database");

const RevokedToken = {
  async add({ token, expiresAt }) {
    await db.query(
      "INSERT INTO revoked_tokens (token, expires_at) VALUES (?, ?)",
      [token, expiresAt],
    );
  },

  // Kiểm tra token có trong blacklist không
  async isRevoked(token) {
    const [rows] = await db.query(
      "SELECT 1 FROM revoked_tokens WHERE token = ?",
      [token],
    );
    return rows.length > 0;
  },

  // Dọn dẹp token đã hết hạn
  async cleanup() {
    await db.query("DELETE FROM revoked_tokens WHERE expires_at < NOW()");
  },
};

module.exports = RevokedToken;
