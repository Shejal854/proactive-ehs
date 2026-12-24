export default function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    next(error);
    return;
  }

  const status = error.status === 400 ? 400 : 500;
  if (status === 500) console.error('Request failed:', error);
  res.status(status).json({
    error: status === 400 ? 'Invalid request body.' : 'Could not process your request.'
  });
}
