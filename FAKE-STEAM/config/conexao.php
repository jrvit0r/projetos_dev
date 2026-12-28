<?php
// Os dados de acesso vêm de variáveis de ambiente.
// Os valores padrão servem para um MySQL local (XAMPP), que usa root sem senha.
$host = getenv('DB_HOST') ?: 'localhost';
$db   = getenv('DB_NAME') ?: 'lancamentos_jogos';
$user = getenv('DB_USER') ?: 'root';
$pass = getenv('DB_PASS') ?: '';

try {
    $conexao = new PDO("mysql:host=$host;dbname=$db;charset=utf8mb4", $user, $pass);
    $conexao->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    error_log($e->getMessage());
    http_response_code(500);
    exit('Não foi possível conectar ao banco de dados. Confira a configuração em config/conexao.php.');
}
