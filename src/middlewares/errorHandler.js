/**
 * Middlewares de tratamento de erros.
 * Centralizam as respostas de erro para que nenhum detalhe interno
 * (stack trace, mensagens do banco) vaze para o cliente.
 */

/** Rota não encontrada -> 404 */
function notFound(req, res) {
  res.status(404).json({
    status: false, status_code: 404,
    message: `Rota ${req.method} ${req.originalUrl} não encontrada.`
  });
}

/** Erro inesperado -> 500 (detalhes só no log do servidor) */
// eslint-disable-next-line no-unused-vars
function errorHandler(erro, req, res, next) {
  console.error('[ERRO]', erro);
  res.status(500).json({
    status: false, status_code: 500,
    message: 'Erro interno do servidor. Tente novamente mais tarde.'
  });
}

module.exports = { notFound, errorHandler };
