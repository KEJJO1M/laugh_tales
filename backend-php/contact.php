<?php
// Handles contact and feedback messages sent by visitors
require_once __DIR__ . '/config.php';

$input = json_decode(file_get_contents('php://input'), true);

$name    = trim($input['name'] ?? '');
$email   = trim($input['email'] ?? '');
$message = trim($input['message'] ?? '');

if ($name === '' || $email === '' || $message === '') {
    http_response_code(400);
    echo json_encode(["message" => "Please fill in name, email, and message."]);
    exit;
}

// Save contact message safely with a prepared statement
$stmt = $pdo->prepare(
    "INSERT INTO contact_messages (sender_name, email, message)
     VALUES (:name, :email, :message)"
);
$stmt->execute([
    ':name'    => $name,
    ':email'   => $email,
    ':message' => $message,
]);

echo json_encode(["message" => "Message received! Thank you for contacting Laugh Tales."]);