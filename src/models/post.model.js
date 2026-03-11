const db = require("../config/database");

const Post = {
  // Đếm tổng số posts (có filter theo user_id nếu truyền vào)
  async count(filters = {}) {
    let sql = "SELECT COUNT(*) AS total FROM posts";
    const params = [];

    if (filters.user_id) {
      sql += " WHERE user_id = ?";
      params.push(filters.user_id);
    }

    const [rows] = await db.query(sql, params);
    return rows[0].total;
  },

  // Lấy danh sách posts có phân trang
  async findAll(filters = {}, limit, offset) {
    let sql = "SELECT * FROM posts";
    const params = [];

    if (filters.user_id) {
      sql += " WHERE user_id = ?";
      params.push(filters.user_id);
    }

    sql += " ORDER BY created_at DESC LIMIT ? OFFSET ?";
    params.push(limit, offset);

    const [rows] = await db.query(sql, params);
    return rows;
  },
};

module.exports = Post;
