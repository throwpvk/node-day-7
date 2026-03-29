const User = require("../models/user.model");

const UserService = {
  async search(q, currentUserId) {
    if (!q || q.trim() === "") return [];
    const users = await User.search(q.trim());
    return users.filter((user) => user.id !== currentUserId);
  },
};

module.exports = UserService;
