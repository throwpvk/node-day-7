const User = require("../models/user.model");

const UserService = {
  async search(q) {
    if (!q || q.trim() === "") return [];
    return User.search(q.trim());
  },
};

module.exports = UserService;
