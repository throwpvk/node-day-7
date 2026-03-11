const UserService = require("../services/user.service");

const UserController = {
  async search(req, res, next) {
    try {
      const users = await UserService.search(req.query.q);
      res.success(users);
    } catch (err) {
      next(err);
    }
  },
};

module.exports = UserController;
