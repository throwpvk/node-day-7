function createRateLimiter({ windowMs, maxRequests, message }) {
  // Lưu trữ số request theo IP: { ip: { count, resetTime } }
  const requestMap = new Map();

  return function (req, res, next) {
    const ip = req.ip || req.connection.remoteAddress;
    const now = Date.now();

    if (!requestMap.has(ip)) {
      // Tạo mới khi lần đầu IP này gửi request
      requestMap.set(ip, {
        count: 1,
        resetTime: now + windowMs,
      });
      return next();
    }

    const record = requestMap.get(ip);

    // Hết window time → reset counter
    if (now > record.resetTime) {
      requestMap.set(ip, {
        count: 1,
        resetTime: now + windowMs,
      });
      return next();
    }

    // Vẫn trong window time
    if (record.count >= maxRequests) {
      return res.status(429).json({ error: message });
    }

    // Tăng counter và cho phép tiếp tục
    record.count += 1;
    return next();
  };
}

// Export mặc định
const apiRateLimiter = createRateLimiter({
  windowMs: 60000,
  maxRequests: 100,
  message: "Too many requests",
});

module.exports = { createRateLimiter, apiRateLimiter };
