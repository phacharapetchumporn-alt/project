<?php
$open_connect = 1;
require('../connect.php');

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $gender    = trim($_POST['gender']);
    $style     = trim($_POST['styleSelection']);
    $occasion  = trim($_POST['occasion']);

    // ถ้าทุกช่องว่าง
    if (
        empty($gender) && empty($style) && empty($occasion)
    ) {
        header('Location: result.php');
        exit();
    }

    // INSERT พร้อมระบุชื่อคอลัมน์
   $sql = "INSERT INTO choice 
        (gender, style, occasion)
        VALUES 
        ('$gender', '$style', '$occasion')";

    if ($conn->query($sql) === TRUE) {
        header('Location: result.php?ok=1');
        exit();
    } else {
        echo "Error: " . $conn->error;
    }

} else {
    header('Location: result.php');
    exit();
}
?>