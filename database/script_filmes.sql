-- =====================================================
-- UniFECAF Flix - Script de criacao do banco de dados
-- SGBD: MySQL 8+ (compativel com MariaDB 10.5+)
-- =====================================================

SET NAMES utf8mb4;
DROP DATABASE IF EXISTS db_filmes;
CREATE DATABASE db_filmes CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE db_filmes;

CREATE TABLE tbl_filme (
    id                INT UNSIGNED NOT NULL AUTO_INCREMENT,
    nome              VARCHAR(100) NOT NULL,
    sinopse           TEXT         NOT NULL,
    duracao           TIME         NOT NULL,
    data_lancamento   DATE         NOT NULL,
    data_relancamento DATE         NULL,
    foto_capa         VARCHAR(255) NULL,
    valor_unitario    DECIMAL(8,2) NOT NULL DEFAULT 0.00,
    PRIMARY KEY (id),
    INDEX idx_filme_nome (nome)
) ENGINE=InnoDB;

INSERT INTO tbl_filme (nome, sinopse, duracao, data_lancamento, data_relancamento, foto_capa, valor_unitario) VALUES
('O Poderoso Chefão', 'A saga da família Corleone, uma das mais poderosas da máfia ítalo-americana, e a transição do poder de Vito para seu filho Michael.', '02:55:00', '1972-03-24', NULL, 'https://exemplo.com/capas/poderoso-chefao.jpg', 19.90),
('Matrix', 'Um hacker descobre que a realidade em que vive é uma simulação criada por máquinas e se une à resistência humana para combatê-las.', '02:16:00', '1999-03-31', '2021-12-22', 'https://exemplo.com/capas/matrix.jpg', 14.90),
('Interestelar', 'Em um futuro onde a Terra está à beira do colapso, astronautas viajam através de um buraco de minhoca em busca de um novo lar para a humanidade.', '02:49:00', '2014-11-06', '2020-05-10', 'https://exemplo.com/capas/interestelar.jpg', 17.90),
('Cidade de Deus', 'Dois jovens crescem na favela Cidade de Deus, no Rio de Janeiro, e seguem caminhos opostos: um como fotógrafo e outro como traficante.', '02:10:00', '2002-08-30', NULL, 'https://exemplo.com/capas/cidade-de-deus.jpg', 12.90),
('Parasita', 'Uma família pobre se infiltra aos poucos na casa de uma família rica, desencadeando uma série de eventos inesperados.', '02:12:00', '2019-11-07', NULL, 'https://exemplo.com/capas/parasita.jpg', 18.90),
('Central do Brasil', 'Uma ex-professora que escreve cartas para analfabetos na estação ferroviária ajuda um menino órfão a encontrar o pai no sertão nordestino.', '01:50:00', '1998-04-03', NULL, 'https://exemplo.com/capas/central-do-brasil.jpg', 11.90),
('Clube da Luta', 'Um funcionário insatisfeito com a rotina funda, ao lado de um vendedor de sabão carismático, um clube clandestino de lutas que foge ao controle.', '02:19:00', '1999-10-15', NULL, 'https://exemplo.com/capas/clube-da-luta.jpg', 13.90),
('O Auto da Compadecida', 'As aventuras de João Grilo e Chicó, dois nordestinos pobres e espertos que enganam todo mundo no sertão da Paraíba.', '01:44:00', '2000-09-15', '2024-11-21', 'https://exemplo.com/capas/auto-da-compadecida.jpg', 12.90),
('Forrest Gump', 'A vida extraordinária de um homem de bom coração e poucas luzes que, sem querer, participa dos grandes acontecimentos da história americana.', '02:22:00', '1994-07-06', NULL, 'https://exemplo.com/capas/forrest-gump.jpg', 14.90),
('Divertida Mente', 'As emoções de uma menina de 11 anos — Alegria, Tristeza, Raiva, Medo e Nojinho — tentam guiá-la durante uma mudança de cidade.', '01:35:00', '2015-06-19', NULL, 'https://exemplo.com/capas/divertida-mente.jpg', 15.90);
