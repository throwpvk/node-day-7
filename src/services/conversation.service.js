const Conversation = require("../models/conversation.model");
const Message = require("../models/message.model");
const User = require("../models/user.model");

const ConversationService = {
  async create({ name, type, participant_ids = [], created_by }) {
    const conversation = await Conversation.create({ name, type, created_by });
    const allParticipants = [...new Set([created_by, ...participant_ids])];

    for (const userId of allParticipants) {
      await Conversation.addParticipant(conversation.id, userId);
    }

    return conversation;
  },

  async getByUser(userId) {
    return Conversation.findByUserId(userId);
  },

  async addParticipant(conversationId, userId, requesterId) {
    const conversation = await Conversation.findById(conversationId);
    if (!conversation)
      throw { status: 404, message: "Conversation không tồn tại" };
    if (conversation.type !== "group")
      throw {
        status: 400,
        message: "Chỉ có thể thêm thành viên vào group chat",
      };

    const isMember = await Conversation.isParticipant(
      conversationId,
      requesterId,
    );
    if (!isMember)
      throw { status: 403, message: "Bạn không có quyền thêm thành viên" };

    const userExists = await User.findById(userId);
    if (!userExists) throw { status: 404, message: "Người dùng không tồn tại" };

    const alreadyParticipant = await Conversation.isParticipant(
      conversationId,
      userId,
    );
    if (alreadyParticipant)
      throw { status: 409, message: "Người dùng đã tham gia conversation" };

    await Conversation.addParticipant(conversationId, userId);
  },

  async sendMessage({ conversationId, senderId, content }) {
    const isMember = await Conversation.isParticipant(conversationId, senderId);
    if (!isMember)
      throw { status: 403, message: "Bạn không có trong conversation này" };

    return Message.create({
      conversation_id: conversationId,
      sender_id: senderId,
      content,
    });
  },

  async getMessages(conversationId, requesterId) {
    const isMember = await Conversation.isParticipant(
      conversationId,
      requesterId,
    );
    if (!isMember)
      throw { status: 403, message: "Bạn không có trong conversation này" };

    return Message.findByConversationId(conversationId);
  },

  async editMessage({ messageId, userId, content }) {
    const message = await Message.findByIdWithSender(messageId);
    if (!message) throw { status: 404, message: "Tin nhắn không tồn tại" };
    if (message.deleted_at)
      throw { status: 400, message: "Không thể sửa tin nhắn đã xóa" };
    if (message.sender_id !== userId)
      throw { status: 403, message: "Bạn không có quyền sửa tin nhắn này" };

    return Message.update(messageId, content);
  },

  async deleteMessage({ messageId, userId }) {
    const message = await Message.findByIdWithSender(messageId);
    if (!message) throw { status: 404, message: "Tin nhắn không tồn tại" };
    if (message.deleted_at)
      throw { status: 400, message: "Tin nhắn đã bị xóa trước đó" };
    if (message.sender_id !== userId)
      throw { status: 403, message: "Bạn không có quyền xóa tin nhắn này" };

    await Message.softDelete(messageId);
  },
};

module.exports = ConversationService;
