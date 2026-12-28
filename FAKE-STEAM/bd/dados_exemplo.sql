-- Dados de demonstração. Todos os usuários são fictícios.
-- Contas: admin / admin123 e visitante / visitante123
SET NAMES utf8mb4;
USE lancamentos_jogos;

INSERT INTO usuarios (id, usuario, senha, nome, genero, data_nascimento, cpf, nivel_acesso) VALUES
(1, 'admin', '$2y$10$VnwMLb7nEtPUWEvmGEsROeS3Qv4YKI7rbQJczROrGvVj5BWgLLAzG', 'Administrador Demo', 'M', '2000-01-01', '00000000000', 'admin'),
(2, 'visitante', '$2y$10$AOVyMkAaiRA3mW894KzQau4qAtPb1yO1BndIrv9DjjjfZa5yEEa9q', 'Visitante Demo', 'F', '2000-01-01', '00000000001', 'usuario');

INSERT INTO categorias (id, nome_categoria) VALUES
('1', 'RPG'),
('2', 'Estratégia'),
('3', 'Ação'),
('4', 'Aventura'),
('5', 'Esportes'),
('6', 'Simulação'),
('7', 'OpenWorld'),
('8', 'Luta');

INSERT INTO jogos (id, titulo, descricao, imagem, capa_video, video, data_lancamento, valor, usuario_id) VALUES
('17', 'Red Dead Redemption 2', 'Red Dead Redemption 2, a épica aventura de mundo aberto da Rockstar Games aclamada pela crítica e o jogo mais bem avaliado desta geração de consoles, agora chega aprimorado para PC com conteúdos inéditos no Modo História, melhorias visuais e muito mais.', '1730760711_RedDeadRedemption2.png', 'capaRed Dead Redemption 2.jpg', 'https://youtu.be/SXvQ1nK4oxk?si=uawALEXE1vX2nx1N', '2024-12-02', '299.9', '1'),
('18', 'Grand Theft Auto VI', 'Grand Theft Auto VI é um jogo de mundo aberto da Rockstar Games, focado em exploração, ação e uma narrativa sobre o crime organizado, com gráficos avançados e interação imersiva no ambiente.', 'uuhy791ml0pc1.jpg', 'gta6-capa-1h7gcqluigx9e.jpg', 'https://youtu.be/QdBZY2fkU-0', '2025-01-01', '11000.0', '1'),
('19', 'God of war Ragnarok', 'Kratos e Atreus embarcam numa viagem mítica em busca de respostas antes da chegada do Ragnarök — agora no PC.', '1730762938_GodofWarRagnarkcapa.jpg', 'imagem_2022-07-26_084006658.png', 'https://youtu.be/x6oF3Jxu7X0?si=1hgZW70HffTHUNeL', '2024-11-25', '349.9', '1'),
('20', 'Dragon Ball Project: Multi', 'O Dragon Ball Project: Multi traz curiosidade, justamente por se tratar de um MOBA da franquia – com confrontos entre equipes de 4 jogadores cada e trazendo os maiores heróis e vilões para dentro da experiência, como Goku, Vegeta, Majin Buu e diversos outros.', 'dragon-ball-project-multi_1xws.jpg', 'capa_dragon.jpg', 'https://youtu.be/d6bowq2uQM0?si=5r2JkQn0bsLJAPxL', '2025-02-10', '450.99', '1'),
('21', 'Dune: Awakening', 'Arrakis abre as portas para o público dos videogames em Dune: Awakening, que permite aos jogadores criarem bases, enfrentarem as ameaças, voar em busca de recursos e explorar o planeta visto nos filmes e livros. Misturando mundo aberto com sobrevivência, difícil os fãs da franquia não se empolgarem com o projeto.', 'transferir.jpg', 'hq720.jpg', 'https://youtu.be/J18oH_FBDYM?si=uvthGwdQsmeV4sb6', '2025-04-30', '201.2', '1'),
('22', 'Pokémon Legends Z-A', 'Pokémon Legends Z-A traz um dos maiores potenciais para se tornar um dos queridinhos dos jogadores nessa lista dos 10 jogos mais esperados. O retorno para Kalos, as mega evoluções e o formato que já fez sucesso em Legends Arceus prometem uma aventura única e que deve pavimentar o caminho para os próximos games da franquia.', 'lwcwqk9cm6lc1.jpg', 'hq72ew0.jpg', 'https://youtu.be/AVIxqVfA-Fc?si=Z7g_tigtsasNYerq', '2025-07-15', '705.99', '1'),
('23', 'Assassin''s Creed Shadows', 'Assassin''s Creed Shadows passa no Japão feudal, com dois protagonistas distintos: Yasuke, um samurai africano que serve Oda Nobunaga, e Naoe, um shinobi da província de Iga. Suas habilidades complementares – combate direto e furtividade – trazem perspectivas únicas. A narrativa explora suas visões sobre a unificação do Japão, com foco em alterações culturais, efeitos de luz e sombra e mudanças sazonais para maior modificação.', 'Assassins_Creed_shadows_cover.jpg', '11104850774056.jpg', 'https://youtu.be/XjaMZsfJ60I?si=fVaqCP3lJt67kvMX', '2025-05-27', '350.0', '1');

INSERT INTO jogo_categorias (id, id_jogo, id_categoria) VALUES
('49', '17', '3'),
('50', '17', '4'),
('51', '17', '7'),
('52', '17', '1'),
('53', '18', '3'),
('54', '18', '4'),
('55', '18', '7'),
('56', '18', '1'),
('57', '19', '3'),
('58', '19', '4'),
('59', '19', '8'),
('60', '19', '7'),
('61', '19', '1'),
('62', '20', '2'),
('63', '20', '8'),
('64', '21', '3'),
('65', '21', '4'),
('66', '21', '7'),
('67', '21', '1'),
('68', '21', '6'),
('69', '22', '3'),
('70', '22', '2'),
('71', '22', '8'),
('72', '22', '1'),
('73', '22', '6'),
('74', '23', '3'),
('75', '23', '4'),
('76', '23', '8'),
('77', '23', '7');
