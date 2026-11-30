# UniFECAF Flix – API de Filmes

API REST em **Node.js + Express + MySQL**, organizada no padrão **MVC**.

## Pré-requisitos
- Node.js 18+ (testado na v22)
- MySQL 8+ (ou MariaDB 10.5+)
- Postman (para os testes)

## Como executar

1. **Criar o banco** (cria `db_filmes`, a tabela e insere 10 filmes):
   ```bash
   mysql -u root -p < database/script_filmes.sql
   ```
2. **Configurar variáveis de ambiente**: copie `.env.example` para `.env` e preencha a senha do MySQL.
3. **Instalar dependências e iniciar**:
   ```bash
   npm install
   npm start
   ```
   A API sobe em `http://localhost:3000`.

## Endpoints

| Método | Rota | Descrição | Status |
|-------|------|-----------|--------|
| GET | `/v1/controle-filmes/filme` | Lista todos os filmes | 200, 404, 500 |
| GET | `/v1/controle-filmes/filme/:id` | Busca filme pelo ID | 200, 400, 404, 500 |
| GET | `/v1/controle-filmes/filtro/filme?nome=xxx` | Filtra por nome ou sinopse | 200, 400, 404, 500 |

## Estrutura
```
src/
├── config/database.js          # pool de conexões MySQL
├── models/filmeModel.js        # acesso a dados (SQL)
├── controllers/filmeController.js  # validação + regras + status HTTP
├── routes/filmeRoutes.js       # mapeamento URL -> controller
├── middlewares/errorHandler.js # 404 e 500 centralizados
├── app.js                      # configuração do Express
└── server.js                   # inicialização
database/script_filmes.sql      # script SQL (estrutura + dados)
postman/                        # coleção do Postman (importar no app)
```

## Testes no Postman
Importe `postman/UniFECAF_Flix.postman_collection.json` (Import → arquivo) e rode a coleção
(botão **Run**). A variável `baseUrl` já aponta para `http://localhost:3000/v1/controle-filmes`.
