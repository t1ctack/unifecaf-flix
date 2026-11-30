/**
 * ROUTES - Filme
 * Mapeia cada verbo HTTP + URL para o método do Controller.
 * Prefixo base (/v1/controle-filmes) é aplicado em src/app.js.
 *
 * O filtro fica em um caminho próprio (/filtro/filme) para nunca ser
 * confundido com a rota de busca por identificador (/filme/:id).
 */
const { Router } = require('express');
const filmeController = require('../controllers/filmeController');

const router = Router();

router.get('/filme', filmeController.listarFilmes);
router.get('/filme/:id', filmeController.buscarFilmePorId);
router.get('/filtro/filme', filmeController.filtrarFilmesPorNome);

module.exports = router;
