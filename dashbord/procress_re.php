<?php
$open_connect = 1;
require('../connect.php');

if ($connect->connect_error) {
    die("Connection failed: " . $connect->connect_error);
}

if (isset($_POST['report_value'])) {

    $report_value = trim($_POST['report_value']);

    if (empty($report_value)) {
        header('Location: report.php');
        exit();
    }

    // เก็บค่าแบบง่ายๆ
    $sql = "INSERT INTO report (report_value) VALUES ('$report_value')";

    if ($connect->query($sql) === TRUE) {
        header('Location: report.php?ok=1');
        exit();
    } else {
        echo "Error: " . $connect->error;
    }

} else {
    header('Location: report.php');
    exit();
}
?>