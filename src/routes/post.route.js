const express = require("express");
const router = express.Router();
const PostController = require("../controllers/post.controller");

router.get("/", PostController.getAll);

module.exports = router;
