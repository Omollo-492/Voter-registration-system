<?php
include 'config.php';

header('Content-Type: application/json');

try {
    $stmt = $pdo->query("SELECT * FROM voters ORDER BY registration_date DESC");
    $voters = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($voters);
} catch (Exception $e) {
    echo json_encode(['error' => $e->getMessage()]);
}
?>