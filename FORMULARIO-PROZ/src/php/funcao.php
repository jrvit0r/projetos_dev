<?php
require __DIR__ . '/confg.php';

mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

// Conecta ao banco e cria a tabela na primeira execução
$conn = new mysqli($servername, $username, $senha, $database);
$conn->set_charset('utf8mb4');
$conn->query("CREATE TABLE IF NOT EXISTS alunos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    cpf VARCHAR(14) NOT NULL,
    sexo VARCHAR(20),
    ddd VARCHAR(4),
    telefone VARCHAR(15),
    email VARCHAR(255) NOT NULL,
    nacionalidade VARCHAR(30),
    estado VARCHAR(50),
    cidade VARCHAR(50),
    cep VARCHAR(10)
)");
