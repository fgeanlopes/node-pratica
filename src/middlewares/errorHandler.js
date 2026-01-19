export function errorHandler(err, req, res, next) {
  console.error("Erro global:", err.message);

  // Returns real error in development; generic in production
  const isDevelopment = process.env.NODE_ENV !== "production";
  res.status(err.status || 500).json({
    error: isDevelopment ? err.message : "Erro interno do servidor",
  });
}
