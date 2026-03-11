const express = require("express");
const router = express.Router();
const AuthController = require("../controllers/auth.controller");
const authRequired = require("../middlewares/authRequired");

router.post("/register", AuthController.register);
router.post("/login", AuthController.login);
router.post("/refresh-token", AuthController.refresh);
router.post("/logout", authRequired, AuthController.logout);

module.exports = router;
