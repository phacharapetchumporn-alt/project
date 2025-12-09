<?php
session_start();
// รับข้อมูลจากฟอร์ม
$email = $_POST['email_account'];
$password = $_POST['password_account'];
// เชื่อมต่อฐานข้อมูล
$conn = new mysqli("localhost", "root", "", "web_db"); // <-- ใส่ชื่อ database ที่ถูกต้อง

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
// เช็คอีเมล
$sql = "SELECT * FROM account WHERE email_account = '$email' LIMIT 1";
$result = $conn->query($sql);

if ($result->num_rows == 1) {
    $row = $result->fetch_assoc();
    // เช็ครหัสผ่าน (แบบไม่เข้ารหัส)
    if ($password == $row['password_account']) {

        // เก็บ session
        $_SESSION['user'] = $row['email_account'];

        // ไปหน้า index
        header("Location: dashbord/dashboard.php");
        exit();

    } else {
        echo "<script>alert('รหัสผ่านไม่ถูกต้อง'); window.location='form-login.php';</script>";
    }

} else {
    echo "<script>alert('ไม่พบบัญชีนี้'); window.location='form-login.php';</script>";
}

$conn->close();
?>
