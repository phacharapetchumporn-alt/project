<!DOCTYPE html>
<html lang="th">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SRTDash - Modern Dashboard (No Charts)</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <link rel="stylesheet" href="styleReport.css">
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
                <ul class="submenu" style="<?= ($current_page == 'custom.php' || $current_page == 'addcostume.php') ? 'max-height:200px;' : '' ?>">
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
            <div class="middle-section-grid">
                    <div class="card overview-card">
                        <div class="card-header">
                            <i class="fas fa-flag kpi-icon"></i>
                            <h3>Report</h3>
                        </div>
                        <form action="procress_re.php" method="post">
                            <input class="input" name="report_value" type="text" placeholder="รายงานปัญหา" />
			                <button class="button">SUBMIT</button>
		                </form>
                    </div>
                </div>  
            </div>
        </main>
    </div>

    <script src="scriptReport.js"></script>
</body>
</html>