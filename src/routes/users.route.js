const express = require("express");
const router = express.Router();
const UserController = require("../controllers/user.controller");
const authRequired = require("../middlewares/authRequired");

router.use(authRequired);

router.get("/search", UserController.search);

module.exports = router;
