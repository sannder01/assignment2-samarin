function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      error: { status: 400, message: 'Invalid JSON in request body' },
    });
  }

  if (err.status >= 400 && err.status < 500) {
    return res.status(err.status).json({
      error: { status: err.status, message: err.message, details: err.details },
    });
  }

  console.error(`Request ${req.id} failed:`, err);
  res.status(500).json({
    error: { status: 500, message: 'Internal server error', requestId: req.id },
  });
}

module.exports = errorHandler;
