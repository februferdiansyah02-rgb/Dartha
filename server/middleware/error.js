export function apiError(status, message, extra = {}) {
  const err = new Error(message);
  err.status = status;
  Object.assign(err, extra);
  return err;
}

export function asyncHandler(fn) {
  return (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
}

export function errorHandler(err, req, res, _next) {
  const status = err.status || err.statusCode || 500;
  const pesan = err.message || "Kesalahan server";
  if (status >= 500) console.error("[api]", pesan);
  res.status(status).json({
    error: pesan,
    ...(err.code ? { code: err.code } : {}),
    ...(err.details ? { details: err.details } : {}),
  });
}
