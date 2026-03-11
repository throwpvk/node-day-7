const ConversationService = require("../services/conversation.service");

const ConversationController = {
  async create(req, res, next) {
    try {
      const { name, type, participant_ids } = req.body;
      const result = await ConversationService.create({
        name,
        type,
        participant_ids,
        created_by: req.user.id,
      });
      res.success(result, 201);
    } catch (err) {
      if (err.status) return res.error(err.status, err.message);
      next(err);
    }
  },

  async getAll(req, res, next) {
    try {
      const result = await ConversationService.getByUser(req.user.id);
      res.success(result);
    } catch (err) {
      next(err);
    }
  },

  async addParticipant(req, res, next) {
    try {
      await ConversationService.addParticipant(
        req.params.id,
        req.body.user_id,
        req.user.id,
      );
      res.success({ message: "Thêm thành viên thành công" });
    } catch (err) {
      if (err.status) return res.error(err.status, err.message);
      next(err);
    }
  },

  async sendMessage(req, res, next) {
    try {
      const message = await ConversationService.sendMessage({
        conversationId: req.params.id,
        senderId: req.user.id,
        content: req.body.content,
      });
      res.success(message, 201);
    } catch (err) {
      if (err.status) return res.error(err.status, err.message);
      next(err);
    }
  },

  async getMessages(req, res, next) {
    try {
      const messages = await ConversationService.getMessages(
        req.params.id,
        req.user.id,
      );
      res.success(messages);
    } catch (err) {
      if (err.status) return res.error(err.status, err.message);
      next(err);
    }
  },

  async editMessage(req, res, next) {
    try {
      const message = await ConversationService.editMessage({
        messageId: req.params.messageId,
        userId: req.user.id,
        content: req.body.content,
      });
      res.success(message);
    } catch (err) {
      if (err.status) return res.error(err.status, err.message);
      next(err);
    }
  },

  async deleteMessage(req, res, next) {
    try {
      await ConversationService.deleteMessage({
        messageId: req.params.messageId,
        userId: req.user.id,
      });
      res.success({ message: "Xóa tin nhắn thành công" });
    } catch (err) {
      if (err.status) return res.error(err.status, err.message);
      next(err);
    }
  },
};

module.exports = ConversationController;
