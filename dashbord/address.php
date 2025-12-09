<?php
$open_connect = 1;
require('../connect.php');

if ($connect->connect_error) {
    die("Connection failed: " . $connect->connect_error);
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $Homenumber   = trim($_POST['Homenumber']);
    $Village      = trim($_POST['Village']);
    $Moo          = trim($_POST['Moo']);
    $Soi          = trim($_POST['Soi']);
    $Road         = trim($_POST['Road']);
    $SubDistrict  = trim($_POST['SubDistrict']);
    $District     = trim($_POST['District']);
    $Province     = trim($_POST['Province']);

    // ถ้าทุกช่องว่าง
    if (
        empty($Homenumber) && empty($Village) && empty($Moo) &&
        empty($Soi) && empty($Road) && empty($SubDistrict) &&
        empty($District) && empty($Province)
    ) {
        header('Location: dashboard.php');
        exit();
    }

    // INSERT พร้อมระบุชื่อคอลัมน์
    $sql = "INSERT INTO address_account 
            (Homenumber, Village, Moo, Soi, Road, SubDistrict, District, Province)
            VALUES 
            ('$Homenumber', '$Village', '$Moo', '$Soi', '$Road', '$SubDistrict', '$District', '$Province')";

    if ($connect->query($sql) === TRUE) {
        header('Location: dashboard.php?ok=1');
        exit();
    } else {
        echo "Error: " . $connect->error;
    }

} else {
    header('Location: dashboard.php');
    exit();
}
?>
