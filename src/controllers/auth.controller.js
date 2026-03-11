const AuthService = require("../services/auth.service");
const jwt = require("jsonwebtoken");

const AuthController = {
  async register(req, res, next) {
    try {
      const { name, email, password } = req.body;
      const result = await AuthService.register({ name, email, password });
      res.success(result, 201);
    } catch (err) {
      if (err.status) return res.error(err.status, err.message);
      next(err);
    }
  },

  async login(req, res, next) {
    try {
      const { email, password } = req.body;
      const result = await AuthService.login({ email, password });
      res.success(result);
    } catch (err) {
      if (err.status) return res.error(err.status, err.message);
      next(err);
    }
  },

  async refresh(req, res, next) {
    try {
      const { refresh_token } = req.body;
      if (!refresh_token) return res.error(400, "Thiếu refresh_token");
      const result = await AuthService.refresh(refresh_token);
      res.success(result);
    } catch (err) {
      if (err.status) return res.error(err.status, err.message);
      next(err);
    }
  },

  async logout(req, res, next) {
    try {
      const token = req.headers["authorization"].split(" ")[1];
      const decoded = jwt.decode(token);
      await AuthService.logout(token, decoded.exp);
      res.success({ message: "Đăng xuất thành công" });
    } catch (err) {
      next(err);
    }
  },
};

module.exports = AuthController;
