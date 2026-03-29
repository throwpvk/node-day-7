const Post = require("../models/post.model");

const PostService = {
  async getPosts(query) {
    // Xử lý và validate các params
    const page = Math.max(parseInt(query.page) || 1, 1); // tối thiểu page 1
    let parsedLimit = parseInt(query.limit, 10);
    if (Number.isNaN(parsedLimit) || parsedLimit < 1) parsedLimit = 20;
    const limit = Math.min(parsedLimit, 500); // tối đa 500
    const offset = (page - 1) * limit;
    const filters = {};

    if (query.user_id) filters.user_id = parseInt(query.user_id);

    // Gọi model
    const [posts, total] = await Promise.all([
      Post.findAll(filters, limit, offset),
      Post.count(filters),
    ]);

    // Tính pagination
    const from = total === 0 ? null : offset + 1;
    const to = total === 0 ? null : Math.min(offset + limit, total);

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
