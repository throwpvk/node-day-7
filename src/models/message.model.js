const db = require("../config/database");

const Message = {
  async create({ conversation_id, sender_id, content }) {
    const [result] = await db.query(
      "INSERT INTO messages (conversation_id, sender_id, content) VALUES (?, ?, ?)",
      [conversation_id, sender_id, content],
    );
    return Message.findById(result.insertId);
  },

  async findById(id) {
    const [rows] = await db.query("SELECT * FROM messages WHERE id = ?", [id]);
    return rows[0] || null;
  },

  async findByConversationId(conversationId) {
    const [rows] = await db.query(
      `SELECT
        m.id,
        m.sender_id,
        CASE WHEN m.deleted_at IS NOT NULL THEN NULL ELSE m.content END AS content,
        m.edited_at  IS NOT NULL AS is_edited,
        m.deleted_at IS NOT NULL AS is_deleted,
        m.created_at,
        u.name  AS sender_name,
        u.email AS sender_email
       FROM messages m
       INNER JOIN users u ON u.id = m.sender_id
       WHERE m.conversation_id = ?
       ORDER BY m.created_at ASC`,
      [conversationId],
    );
    return rows;
  },

  async update(id, content) {
    await db.query(
      "UPDATE messages SET content = ?, edited_at = NOW(), updated_at = NOW() WHERE id = ?",
      [content, id],
    );
    return Message.findById(id);
  },

  async softDelete(id) {
    await db.query(
      "UPDATE messages SET deleted_at = NOW(), updated_at = NOW() WHERE id = ?",
      [id],
    );
  },

  async findByIdWithSender(id) {
    const [rows] = await db.query("SELECT * FROM messages WHERE id = ?", [id]);
    return rows[0] || null;
  },
};

module.exports = Message;
