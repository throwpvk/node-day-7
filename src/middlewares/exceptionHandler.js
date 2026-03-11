function exceptionHandler(err, req, res, next) {
  console.error("Exception:", err);
  res.error(500, err.message, err);
}

module.exports = exceptionHandler;
