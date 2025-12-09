<?php
$servername = "localhost"; // ตัวแปรที่ประกาศ
$username = "root";
$password = ""; 
$dbname = "image_blob"; // ตัวแปรที่ประกาศ

    try {
        // แก้ไข: เปลี่ยน $hostname เป็น $servername
        // แก้ไข: เปลี่ยน $database เป็น $dbname
        $conn = new PDO("mysql:host=$servername;dbname=$dbname", $username, $password); 
        $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        // ข้อความ Connect succeddfully ยังมีคำว่า 'succeddfully' ที่สะกดผิด 
        //echo "Connect successfully"; 
    } catch(PDOException $e){
        echo "Connect failed: " . $e->getMessage();
    }
?>