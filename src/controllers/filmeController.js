/**
 * CONTROLLER - Filme
 * Recebe a requisição, valida os dados de entrada, chama o Model
 * e devolve a resposta HTTP com o status code adequado.
 * Não contém SQL (responsabilidade do Model) nem definição de rotas.
 */
const filmeModel = require('../models/filmeModel');

/** Monta o envelope padrão de resposta de sucesso. */
function respostaLista(filmes) {
  return { status: true, status_code: 200, quantidade: filmes.length, filmes };
}

/** GET /v1/controle-filmes/filme */
async function listarFilmes(req, res, next) {
  try {
    const filmes = await filmeModel.selectAllFilmes();

    if (filmes.length === 0) {
      return res.status(404).json({
        status: false, status_code: 404, message: 'Nenhum filme encontrado.'
      });
    }
    return res.status(200).json(respostaLista(filmes));
  } catch (erro) {
    next(erro);
  }
}

/** GET /v1/controle-filmes/filme/:id */
async function buscarFilmePorId(req, res, next) {
  try {
    const id = Number(req.params.id);

    // Validação: id precisa ser um inteiro positivo
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        status: false, status_code: 400,
        message: 'ID inválido. Informe um número inteiro maior que zero.'
      });
    }

    const filme = await filmeModel.selectFilmeById(id);

    if (!filme) {
      return res.status(404).json({
        status: false, status_code: 404,
        message: `Filme com id ${id} não encontrado.`
      });
    }
    return res.status(200).json({ status: true, status_code: 200, filme });
  } catch (erro) {
    next(erro);
  }
}

/** GET /v1/controle-filmes/filtro/filme?nome=xxx */
async function filtrarFilmesPorNome(req, res, next) {
  try {
    const termo = (req.query.nome || '').toString().trim();

    // Validação: o parâmetro "nome" é obrigatório e não pode ser vazio
    if (!termo) {
      return res.status(400).json({
        status: false, status_code: 400,
        message: 'Parâmetro "nome" é obrigatório. Ex.: /filtro/filme?nome=matrix'
      });
    }
    if (termo.length > 100) {
      return res.status(400).json({
        status: false, status_code: 400,
        message: 'O parâmetro "nome" deve ter no máximo 100 caracteres.'
      });
    }

    const filmes = await filmeModel.selectFilmesByNome(termo);

    if (filmes.length === 0) {
      return res.status(404).json({
        status: false, status_code: 404,
        message: `Nenhum filme encontrado para "${termo}".`
      });
    }
    return res.status(200).json(respostaLista(filmes));
  } catch (erro) {
    next(erro);
  }
}

module.exports = { listarFilmes, buscarFilmePorId, filtrarFilmesPorNome };
