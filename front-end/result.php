<?php
// บรรทัดนี้ช่วยซ่อน Warning 'Undefined variable' เมื่อเรียกไฟล์โดยตรง
error_reporting(E_ERROR | E_PARSE); 

// เราจะใช้ connet.php เพื่อบันทึกข้อมูลก่อนแสดงผล
include 'connect.php';

// 1. รับค่าตัวแปรทั้งหมดที่ส่งมาจากฟอร์ม (POST method)
// การใช้ ?? '...' ช่วยให้โค้ดไม่พังเมื่อเรียกโดยตรง (ใช้ค่าเริ่มต้นแทน)
$gender = $_POST['gender'] ?? 'w';
$shape = $_POST['bodyShape'] ?? 'Rectangle';
$style = $_POST['style'] ?? 'Minimal';
$occasion = $_POST['occasion'] ?? 'Work';
$formal = $_POST['formality'] ?? 'Casual';
$favColor = $_POST['favColor'] ?? '#000000';

// 2. Logic: สร้าง Main Key สำหรับรูปภาพจาก 3 ตัวแปรหลักเท่านั้น (32 รูปแบบ)
// รูปแบบ: เพศ_สไตล์_โอกาส.jpg
$mainKey = "{$gender}_{$style}_{$occasion}"; 
$outfitFileName = "costume/{$mainKey}.png"; // *** แก้ไขพาธ: ชี้ไปที่โฟลเดอร์ costume ***

// 3. บันทึกข้อมูลทั้งหมดลงในฐานข้อมูล
// ใช้ $conn จาก connet.php
if ($conn) {
    $sql = "INSERT INTO choice (gender, shape, style, color, occasion, formal) 
            VALUES (?, ?, ?, ?, ?, ?)";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("ssssss", $gender, $shape, $style, $favColor, $occasion, $formal);

    if (!$stmt->execute()) {
        error_log("DB Error: " . $stmt->error);
    }
    $stmt->close();
    // ถ้าไม่จำเป็นต้องใช้ $conn ต่อไป สามารถปิดการเชื่อมต่อได้
    //$conn->close();
}

// 4. แปลงชื่อย่อให้เป็นข้อความที่อ่านง่าย (สำหรับแสดงผลสรุปเท่านั้น)
$genderLabel = ($gender == 'w') ? 'Women' : 'Men';
$shapeLabelMap = [
    'Hourglass' , 'Pear' , 'Apple' , 'Rectangle' ,
    'InvertedTriangle' , 'Ellipse' 
];
$shapeLabel = $shapeLabelMap[$shape] ?? $shape;

$styleLabelMap = [
    'Minimal' , 'Vintage' , 'Street' , 'Classic' 
];
$styleLabel = $styleLabelMap[$style] ?? $style;

$occasionLabelMap = [
    'Work' , 'TravelVacation' , 
    'SocialParty' , 'WorkoutStayinghome' 
];
$occasionLabel = $occasionLabelMap[$occasion] ?? $occasion;

$formalLabelMap = [
    'HighFormal' , 'SemiFormal' , 'Casual' 
];
$formalLabel = $formalLabelMap[$formal] ?? $formal;

// 5. ข้อความสรุป
$summary = "You choose your gender: {$genderLabel}, style: {$styleLabel}, For the opportunity: {$occasionLabel} ";
?>
<!DOCTYPE html>
<html lang="th">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Recommended set for you</title>
    <link rel="stylesheet" href="pro.css"> 
</head>
<body>
    <header class="main-header">
        <h1>Recommended set for you</h1>
    </header>

    <div class="container">
        <h3 class="recommendation-header">Recommended set for you</h3>
        <p class="summary-text" id="summaryText"><?php echo $summary; ?></p>
        
        <div class="results-grid" id="resultsGrid">
            
            <div class="outfit-card">
                <img class="outfit-image" src="<?php echo $outfitFileName; ?>" alt="ชุดแนะนำหลัก">
                <div class="outfit-content">
                    <h4>The right outfit for you (<?php echo $styleLabel; ?>)</h4>
                    <p><strong>Recommended styles:</strong> <?php echo $styleLabel; ?></p>
                    <p class="reason-text">This set is recommended based on: gender, style, and the occasion you choose, with an emphasis on style. <?php echo $styleLabel; ?> Which is appropriate for the activity '<?php echo $occasionLabel; ?>'</p>
                </div>
            </div>
            
        </div>

        <div class="form-actions" style="margin-top: 50px;">
            <a href="pro.php" class="btn primary-btn">Start a new search</a>
        </div>
    </div>
</body>
</html>