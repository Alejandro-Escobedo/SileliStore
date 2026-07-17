<?php

$host = "sql301.infinityfree.com";
$dbname = "if0_42429729_papeleria";
$user = "if0_42429729";
$password = "3avg7SHGKgQcT8";
$charset = "utf8mb4";

$dsn = "mysql:host=$host;dbname=$dbname;charset=$charset";

$opciones = [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES => false,
];

try {
    $pdo = new PDO($dsn, $user, $password, $opciones);
} catch (PDOException $e) {
    die("Error de conexión: " . $e->getMessage());
}