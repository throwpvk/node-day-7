const Post = require("../models/post.model");

const PostService = {
  async getPosts(query) {
    // Xử lý và validate các params
    const page = Math.max(parseInt(query.page) || 1, 1); // tối thiểu page 1
    const limit = Math.min(parseInt(query.limit) || 20, 500); // tối đa 500
    const offset = (page - 1) * limit;
    const filters = {};

    if (query.user_id) filters.user_id = parseInt(query.user_id);

    // Gọi model
    const [posts, total] = await Promise.all([
      Post.findAll(filters, limit, offset),
      Post.count(filters),
    ]);

    // Tính pagination
    const from = total === 0 ? 0 : offset + 1;
    const to = Math.min(offset + limit, total);

    return {
      data: posts,
      pagination: {
        total,
        per_page: limit,
        current_page: page,
        from,
        to,
      },
    };
  },
};

module.exports = PostService;
