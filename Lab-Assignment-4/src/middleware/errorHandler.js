const errorHandler = (err, req, res, next) => {
  if (err.name === "CastError") {
    return res.status(400).json({ message: "Invalid ID format" });
  }

  if (err.code === 11000) {
    return res.status(409).json({ message: "Duplicate field value" });
  }

  console.error(err);
  res.status(err.statusCode || 500).json({
    message: err.message || "Server error",
  });
};

module.exports = errorHandler;
