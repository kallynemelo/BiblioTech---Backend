// Middleware de rotas não encontradas
const notFoundMiddleware = (req, res) => {
  return res.status(404).json({
    success: false,
    message: `Rota ${req.method} ${req.originalUrl} não encontrada`,
  });
};

// Middleware global de tratamento de erros
const errorMiddleware = (err, req, res, next) => {
  console.error('Erro:', err.stack);

  const status = err.status || 500;
  const message = err.message || 'Erro interno do servidor';

  return res.status(status).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

module.exports = { notFoundMiddleware, errorMiddleware };