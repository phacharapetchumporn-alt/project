<!DOCTYPE html>
<html lang="th">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SRTDash - Modern Dashboard (No Charts)</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
    <link rel="stylesheet" href="styledash.css">
    </head>
<body>
    <div class="dashboard-wrapper">
        
        <?php
        // กำหนดตัวแปรเพื่อเช็คหน้า
        $current_page = basename($_SERVER['PHP_SELF']);
        ?>

        <aside class="sidebar">
        <div class="sidebar-header">
            <span class="sidebar-title">What U  <span>Wear ? </span></span>
        </div>

        <nav class="sidebar-nav">
            <ul>
                <li class="nav-item <?= ($current_page == 'dashboard.php') ? 'active' : '' ?>">
                    <a href="dashboard.php"><i class="fas fa-user"></i> PROFILE</a>
                </li>

            <li class="nav-item has-submenu <?= ($current_page == 'costume.php' || $current_page == 'addcostume.php') ? 'open active' : '' ?>">
                <a href="#">
                    <span><i class="fas fa-tshirt"></i> Costume</span>
                    <i class="fas fa-chevron-down"></i>
                </a>
                <ul class="submenu" style="<?= ($current_page == 'costume.php' || $current_page == 'addcostume.php') ? 'max-height:200px;' : '' ?>">
                    <li><a class="<?= ($current_page == 'costume.php') ? 'active' : '' ?>" href="costume.php">View Costume</a></li>
                    <li><a class="<?= ($current_page == 'addcostume.php') ? 'active' : '' ?>" href="addcostume.php">Add Costume</a></li>
                </ul>
                </li>

                <li class="nav-item <?= ($current_page == 'report.php') ? 'active' : '' ?>">
                    <a href="report.php"><i class="fas fa-flag"></i> Report</a>
                </li>

                <li class="nav-item <?= ($current_page == 'report.php') ? 'active' : '' ?>">
                    <a href="../front-end/pro.php"><i class="fas fa-arrow-left"></i> Go Back</a>
                </li>
            </ul>
        </nav>
        </aside>


        <main class="main-content">
            <header class="navbar">
                <div class="navbar-left">
                    <span class="breadcrumb">Home</span>
                </div>
                <div class="navbar-right">
                    <i class="fas fa-bell icon-button"></i>
                    <i class="fas fa-envelope icon-button"></i>
                </div>
            </header>

            <div class="dashboard-body">

                 <div class="kpi-cards-grid">
                    <div class="kpi-card">
                        <div class="kpi-header">
                            <i class="fas fa-user kpi-icon"></i>
                            <h3>Name</h3> </div>
                        <p class="kpi-value" id="kpi-name-value">กำลังโหลด...</p>
                    </div>
    
                    <div class="kpi-card">
                        <div class="kpi-header">
                            <i class="fas fa-envelope kpi-icon"></i>
                            <h3>Email</h3> </div>
                        <p class="kpi-value" id="kpi-email-value">กำลังโหลด...</p>
                    </div>
    
                </div>

                <div class="middle-section-grid">
                    <div class="card overview-card">
                        <div class="card-header">
			                <i class="fas fa-home kpi-icon"></i>
                            <h3>Address</h3>
                        </div>
                        <form action="address.php" method="post">
                            <input class="input" name="Homenumber" type="text" placeholder="บ้านเลขที่" />
			                <input class="input" name="Village" type="text" placeholder="หมู่บ้าน" />
			                <input class="input" name="Moo" type="text" placeholder="หมู่" />
                            <input class="input" name="Soi" type="text" placeholder="ซอย" />
                            <input class="input" name="Road" type="text" placeholder="ถนน" />
			                <input class="input" name="SubDistrict" type="text" placeholder="ตำบล" />
			                <input class="input" name="District" type="text" placeholder="อำเภอ" />
                            <input class="input" name="Province" type="text" placeholder="จังหวัด" />
			                <button class="button">SUBMIT</button>
		                </form>
                        <div class="card-header">
                            <?php
                                require('../connect.php');
                                if ($_SERVER['REQUEST_METHOD'] == 'POST') {
                                    echo "<h3>ข้อมูลที่กรอก:</h3>";

                                $Homenumber  = htmlspecialchars($_POST['Homenumber']);
                                $Village     = htmlspecialchars($_POST['Village']);
                                $Moo         = htmlspecialchars($_POST['Moo']);
                                $Soi         = htmlspecialchars($_POST['Soi']);
                                $Road        = htmlspecialchars($_POST['Road']);
                                $SubDistrict = htmlspecialchars($_POST['SubDistrict']);
                                $District    = htmlspecialchars($_POST['District']);
                                $Province    = htmlspecialchars($_POST['Province']);

                                echo "<h3>ข้อมูลที่กรอก:</h3>";
                                echo "บ้านเลขที่: $Homenumber <br>";
                                echo "หมู่บ้าน: $Village <br>";
                                echo "หมู่: $Moo <br>";
                                echo "ซอย: $Soi <br>";
                                echo "ถนน: $Road <br>";
                                echo "ตำบล: $SubDistrict <br>";
                                echo "อำเภอ: $District <br>";
                                echo "จังหวัด: $Province <br>";
                            }
                            ?>
                        </div>

                    </div>
                
                </div>

                
            </div>
        </main>
    </div>

    <script src="scriptdash.js"></script>
</body>
</html>