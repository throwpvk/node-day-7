const jwt = require("jsonwebtoken");
const RevokedToken = require("../models/revokedToken.model");

async function authRequired(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) return res.error(401, "Không tìm thấy token");

  try {
    // verify chữ ký và hạn
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // kiểm tra blacklist
    const revoked = await RevokedToken.isRevoked(token);
    if (revoked) return res.error(401, "Token đã bị thu hồi");

    // Gắn user vào request — dùng sub theo chuẩn JWT
    req.user = { id: decoded.sub, email: decoded.email };
    next();
  } catch (err) {
    if (err.name === "TokenExpiredError")
      return res.error(401, "Token đã hết hạn");
    return res.error(401, "Token không hợp lệ");
  }
}

module.exports = authRequired;
