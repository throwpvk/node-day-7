const PostService = require("../services/post.service");

const PostController = {
  async getAll(req, res, next) {
    try {
      const result = await PostService.getPosts(req.query);
      res.success(result);
    } catch (err) {
      next(err);
    }
  },
};

module.exports = PostController;
