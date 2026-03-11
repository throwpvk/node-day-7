const db = require("../config/database");

const Conversation = {
  async create({ name, type, created_by }) {
    const [result] = await db.query(
      "INSERT INTO conversations (name, type, created_by) VALUES (?, ?, ?)",
      [name, type, created_by],
    );
    return Conversation.findById(result.insertId);
  },

  async findById(id) {
    const [rows] = await db.query("SELECT * FROM conversations WHERE id = ?", [
      id,
    ]);
    return rows[0] || null;
  },

  async findByUserId(userId) {
    const [rows] = await db.query(
      `SELECT c.*
       FROM conversations c
       INNER JOIN conversation_participants cp ON cp.conversation_id = c.id
       WHERE cp.user_id = ?
       ORDER BY c.created_at DESC`,
      [userId],
    );
    return rows;
  },

  async addParticipant(conversationId, userId) {
    await db.query(
      "INSERT IGNORE INTO conversation_participants (conversation_id, user_id) VALUES (?, ?)",
      [conversationId, userId],
    );
  },

  async isParticipant(conversationId, userId) {
    const [rows] = await db.query(
      "SELECT 1 FROM conversation_participants WHERE conversation_id = ? AND user_id = ?",
      [conversationId, userId],
    );
    return rows.length > 0;
  },
};

module.exports = Conversation;
