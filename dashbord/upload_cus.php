<?php
session_start();
require('../confic.php');

if(isset($_FILES["imagecus"]) && $_FILES["imagecus"]["error"] === 0 ){
// ใช้ path แบบ absolute ป้องกันหาโฟลเดอร์ไม่เจอ
    $targetDir = __DIR__ . "/uploads/";
// ถ้าไม่มีโฟลเดอร์ uploads ให้สร้างขึ้น
    if(!is_dir($targetDir)){
        mkdir($targetDir, 0777, true);
    }
// ตั้งชื่อไฟล์ป้องกันซ้ำ
    $originalName = basename($_FILES["imagecus"]["name"]);
    $filename = time() . "_" . $originalName;

    $targetFile = $targetDir . $filename;

    if(move_uploaded_file($_FILES["imagecus"]["tmp_name"], $targetFile)){
    // บันทึกชื่อไฟล์ลง column image_cus
        $stml = $conn->prepare("INSERT INTO image_customs(image_cus) VALUES(?)");

        if($stml->execute([$filename])){
            $_SESSION["success"] = "Image uploaded successfully.";
        } else {
            $_SESSION["error"] = "Database error: cannot insert filename.";
        }

    } else {
        $_SESSION["error"] = "Failed to upload file.";
    }

} else {
    $_SESSION["error"] = "Please select an image.";
}

header("Location: addcustom.php");
exit;
?>
