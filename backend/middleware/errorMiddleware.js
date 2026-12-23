const AppError = require('../utils/AppError');

const notFound = (req, res, next) => {
  next(new AppError(`Route not found: ${req.originalUrl}`, 404));
};

const errorHandler = (err, req, res, next) => {
  console.error('BACKEND ERROR:', {
    method: req.method,
    url: req.originalUrl,
    message: err.message,
    stack: err.stack,
  });

  let error = err;

  if (err.code === 11000) {
    error = new AppError(
      'Duplicate value: that record already exists',
      409
    );
  } else if (err.name === 'ValidationError') {
    const message = Object.values(err.errors)
      .map((e) => e.message)
      .join(', ');

    error = new AppError(message, 400);
  }

  const statusCode = error.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message: error.isOperational
      ? error.message
      : 'Something went wrong',
  });
};

module.exports = { notFound, errorHandler };