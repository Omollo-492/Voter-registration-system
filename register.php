<?php
include 'config.php';

$message = '';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $full_name = trim($_POST['full_name']);
    $id_number = trim($_POST['id_number']);

    if (empty($full_name) || empty($id_number)) {
        $message = "<p style='color: red;'>Please fill in all fields.</p>";
    } else {
        $stmt = $pdo->prepare("SELECT id FROM voters WHERE id_number = ?");
        $stmt->execute([$id_number]);
        if ($stmt->rowCount() > 0) {
            $message = "<p style='color: red;'>A voter with this ID number is already registered.</p>";
        } else {
            $sql = "INSERT INTO voters (full_name, id_number) VALUES (?, ?)";
            $stmt = $pdo->prepare($sql);
            if ($stmt->execute([$full_name, $id_number])) {
                $message = "<p style='color: green;'>Voter registered successfully!</p>";
            } else {
                $message = "<p style='color: red;'>There was an error. Please try again.</p>";
            }
        }
    }
}
?>