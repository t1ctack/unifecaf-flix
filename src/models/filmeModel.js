/**
 * MODEL - Filme
 * Única camada que conversa com o banco de dados.
 * Todas as consultas usam "prepared statements" (placeholders ?),
 * o que protege a API contra SQL Injection.
 */
const db = require('../config/database');

const COLUNAS = `id, nome, sinopse, duracao, data_lancamento,
                 data_relancamento, foto_capa, valor_unitario`;

/** Retorna todos os filmes ordenados por id. */
async function selectAllFilmes() {
  const [linhas] = await db.query(`SELECT ${COLUNAS} FROM tbl_filme ORDER BY id`);
  return linhas;
}

/** Retorna um filme pelo id (ou null se não existir). */
async function selectFilmeById(id) {
  const [linhas] = await db.query(
    `SELECT ${COLUNAS} FROM tbl_filme WHERE id = ?`,
    [id]
  );
  return linhas[0] || null;
}

/** Retorna filmes cujo nome OU sinopse contenham o termo informado. */
async function selectFilmesByNome(termo) {
  const like = `%${termo}%`;
  const [linhas] = await db.query(
    `SELECT ${COLUNAS} FROM tbl_filme
      WHERE nome LIKE ? OR sinopse LIKE ?
      ORDER BY nome`,
    [like, like]
  );
  return linhas;
}

module.exports = { selectAllFilmes, selectFilmeById, selectFilmesByNome };
