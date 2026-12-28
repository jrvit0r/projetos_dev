<?php
// Os dados de acesso vêm de variáveis de ambiente. Nunca coloque senhas neste arquivo.
$servername = getenv('DB_HOST') ?: 'localhost';
$username   = getenv('DB_USER') ?: 'root';
$senha      = getenv('DB_PASS') ?: '';
$database   = getenv('DB_NAME') ?: 'projeto_estudos';
