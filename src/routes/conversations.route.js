const express = require("express");
const router = express.Router();
const ConversationController = require("../controllers/conversation.controller");
const authRequired = require("../middlewares/authRequired");

router.use(authRequired);

router.post("/", ConversationController.create);
router.get("/", ConversationController.getAll);
router.post("/:id/participants", ConversationController.addParticipant);
router.post("/:id/messages", ConversationController.sendMessage);
router.get("/:id/messages", ConversationController.getMessages);
router.put("/:id/messages/:messageId", ConversationController.editMessage);
router.delete("/:id/messages/:messageId", ConversationController.deleteMessage);

module.exports = router;
