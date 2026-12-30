<?php
// Handles free community story submissions from the Vue Creator Studio
require_once __DIR__ . '/config.php';

$input = json_decode(file_get_contents('php://input'), true);

$title    = trim($input['title'] ?? '');
$category = trim($input['category'] ?? 'Joke');
$era      = trim($input['era'] ?? 'Unknown Era');
$origin   = trim($input['origin'] ?? 'World');
$content  = trim($input['content'] ?? '');

// Validate required fields before inserting
if ($title === '' || $content === '') {
    http_response_code(400);
    echo json_encode(["message" => "Title and story content are required."]);
    exit;
}

// Save safely using a prepared statement (protects against SQL injection)
$stmt = $pdo->prepare(
    "INSERT INTO stories (title, category, era, origin, content)
     VALUES (:title, :category, :era, :origin, :content)"
);
$stmt->execute([
    ':title'    => $title,
    ':category' => $category,
    ':era'      => $era,
    ':origin'   => $origin,
    ':content'  => $content,
]);

echo json_encode(["message" => "Story saved successfully! Thank you — KEJJO2026"]);