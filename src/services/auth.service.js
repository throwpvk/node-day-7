const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const RefreshToken = require("../models/refreshToken.model");
const RevokedToken = require("../models/revokedToken.model");

const SALT_ROUNDS = 10;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const AuthService = {
  async register({ name, email, password }) {
    if (!EMAIL_REGEX.test(email || "")) {
      throw { status: 400, message: "Email không hợp lệ" };
    }

    if (!password || password.length < 6) {
      throw { status: 400, message: "Password phải có ít nhất 6 ký tự" };
    }

    const existing = await User.findByEmail(email);
    if (existing) throw { status: 400, message: "Email đã được sử dụng" };

    const hashed = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await User.create({ name, email, password: hashed });

    return AuthService._issueTokenPair(user);
  },

  async login({ email, password }) {
    const user = await User.findByEmail(email);
    if (!user) throw { status: 401, message: "Email hoặc password không đúng" };

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      throw { status: 401, message: "Email hoặc password không đúng" };

    const { password: _, ...safeUser } = user;
    return AuthService._issueTokenPair(safeUser);
  },

  async refresh(refreshToken) {
    // tìm trong DB
    const stored = await RefreshToken.findByToken(refreshToken);
    if (!stored) throw { status: 401, message: "Refresh token không hợp lệ" };

    // kiểm tra hết hạn
    if (new Date(stored.expires_at) < new Date()) {
      await RefreshToken.deleteByToken(refreshToken);
      throw { status: 401, message: "Refresh token đã hết hạn" };
    }

    // xóa refresh token cũ (rotation)
    await RefreshToken.deleteByToken(refreshToken);

    // cấp cặp token mới
    const user = await User.findById(stored.user_id);
    return AuthService._issueTokenPair(user);
  },

  async logout(token, exp) {
    // Thêm access token vào blacklist cho đến khi nó tự hết hạn
    const expiresAt = new Date(exp * 1000); // exp là unix timestamp
    await RevokedToken.add({ token, expiresAt });
  },

  // Tạo cặp access + refresh token, lưu refresh vào DB
  async _issueTokenPair(user) {
    const accessToken = jwt.sign(
      { sub: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN },
    );

    const refreshToken = jwt.sign({ sub: user.id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_REFRESH_EXPIRES_IN,
    });

    // Tính expires_at để lưu DB
    const decoded = jwt.decode(refreshToken);
    const expiresAt = new Date(decoded.exp * 1000);

    await RefreshToken.create({
      userId: user.id,
      token: refreshToken,
      expiresAt,
    });

    const { password: _, ...safeUser } = user;
    return {
      user: safeUser,
      access_token: accessToken,
      refresh_token: refreshToken,
    };
  },
};

module.exports = AuthService;
