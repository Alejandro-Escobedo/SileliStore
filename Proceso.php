<?php

header('Content-Type: application/json; charset=utf-8');
require_once 'configuracion.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'message' => 'Método no permitido.'
    ]);
    exit;
}

$errores = [];

$nombre = trim($_POST['nombre'] ?? '');
$email = trim($_POST['email'] ?? '');
$telefono = trim($_POST['telefono'] ?? '');
$mensaje = trim($_POST['mensaje'] ?? '');

if (strlen($nombre) < 2) {
    $errores[] = 'El nombre es obligatorio.';
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errores[] = 'Correo inválido.';
}

if (strlen($mensaje) < 5) {
    $errores[] = 'El mensaje es muy corto.';
}

if (!empty($errores)) {
    echo json_encode([
        'success' => false,
        'message' => implode(' ', $errores)
    ]);
    exit;
}

try {

    $sql = "INSERT INTO contactos (nombre,email,telefono,mensaje,fecha_creacion)
            VALUES (:nombre,:email,:telefono,:mensaje,NOW())";

    $stmt = $pdo->prepare($sql);

    $stmt->execute([
        ':nombre' => $nombre,
        ':email' => $email,
        ':telefono' => $telefono,
        ':mensaje' => $mensaje
    ]);

    echo json_encode([
        'success' => true,
        'message' => 'Mensaje guardado correctamente.'
    ]);

} catch (PDOException $error) {

    echo json_encode([
        'success' => false,
        'message' => $error->getMessage()
    ]);

}