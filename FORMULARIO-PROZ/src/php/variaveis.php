<?php
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit('Envie os dados pelo formulário.');
}

require __DIR__ . '/funcao.php';

$campos = ['name', 'cpf', 'genero', 'ddd', 'telefone', 'email', 'pais', 'estado', 'cidade', 'cep'];
$valores = array_map(fn($campo) => trim($_POST[$campo] ?? ''), $campos);

// Consulta preparada: os valores nunca são colados direto no SQL
$stmt = $conn->prepare('INSERT INTO alunos
    (nome, cpf, sexo, ddd, telefone, email, nacionalidade, estado, cidade, cep)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
$stmt->bind_param(str_repeat('s', count($valores)), ...$valores);
$stmt->execute();

echo 'Cadastro recebido!';
