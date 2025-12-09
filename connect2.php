<?php
session_start();
header('Content-Type: application/json');

$open_connect = 1; 
require('connect.php'); 

// ถ้าไม่มี session ถือว่ายังไม่ได้ล็อกอิน
if (!isset($_SESSION['user_id'])) {
    echo json_encode(["error" => "Not logged in"]);
    exit();
}

$user_id = $_SESSION['user_id'];

// ดึงข้อมูล user ที่กำลังใช้งานอยู่
$sql = "SELECT username_account, email_account, password_account 
        FROM account 
        WHERE id = '$user_id'";

$result = mysqli_query($connect, $sql);

if ($result && mysqli_num_rows($result) > 0) {
    $row = mysqli_fetch_assoc($result);

    echo json_encode([
        "name" => $row['username_account'],
        "email" => $row['email_account'],
        "password" => $row['password_account']
    ]);
} else {
    echo json_encode(["error" => "User not found"]);
}
?>
