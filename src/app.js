/**
 * Configuração do Express (separada do server.js para facilitar testes).
 */
const express = require('express');
const cors = require('cors');
const filmeRoutes = require('./routes/filmeRoutes');
const { notFound, errorHandler } = require('./middlewares/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());
app.disable('x-powered-by'); // não revela a tecnologia do servidor

app.get('/', (req, res) =>
  res.json({ api: 'UniFECAF Flix', versao: '1.0.0', docs: '/v1/controle-filmes/filme' })
);

// Versionamento da API (v1) + recurso
app.use('/v1/controle-filmes', filmeRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
