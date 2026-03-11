function responseFormat(req, res, next) {
  // Thêm method res.success
  res.success = function (data, status = 200) {
    return res.status(status).json({
      status: "success",
      data,
    });
  };

  // Thêm method res.error
  res.error = function (status, message, error = null) {
    return res.status(status).json({
      status: "error",
      error,
      message,
    });
  };

  next();
}

module.exports = responseFormat;
