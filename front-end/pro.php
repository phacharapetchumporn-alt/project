<!DOCTYPE html>
<html lang="th">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>What U Wear ? 👕👖</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css"> 
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" integrity="sha512-DTOQO9RWCH3ppGqcWaEA1BIZOC6xxalwEsw9c2QQeAIftl+Vegovlnee1c9QX4TctnWMn13TZye+giMm8e2LwA==" crossorigin="anonymous" referrerpolicy="no-referrer" />
    <link rel="stylesheet" href="pro.css">
</head>
<body>

    <header class="main-header">
        <a href="../form-login.php">
        <i class="fas fa-cog icon-button"></i>
        </a>
        <div class="logo">What U  <span>Wear ? </span></div>

        <nav>
            <ul class="menu">
                <li><a href="pro.php">Home</a></li>
                <li><a href="pro-about.php">About</a></li>
                <li><a href="pro-contact.php">Contact</a></li>
            </ul>
        </nav>
    </header> 

    <div class="container">
        <h2 id="mainHeading">Start your search for the right outfit</h2>
        
        <div class="step-indicator">
            Step <span id="currentStep">1</span> of 2 </div>

        <div class="progress-bar-container">
            <div class="progress-bar" id="progressBar"></div>
        </div>
        
        <form id="quizForm" action="pro_procress.php" method="POST">
            
            <div class="step active" id="step1">
                <h3>Step 1: Gender</h3>

                <div class="input-group">
                    
                    <div id="genderGroup"> 
                        <label for="genderW" class="fashion-card-label">
                            <input type="radio" id="genderW" name="gender" value="w" required>
                            <div class="fashion-card radio-style">
                                <div class="text-content">
                                    <h2 class="main-title">Women</h2>
                                </div>
                                <div class="image-container">
                                    <img src="image/banner-03.jpg" alt="Women's collection">
                                </div>
                            </div>
                        </label>

                        <label for="genderM" class="fashion-card-label"> 
                            <input type="radio" id="genderM" name="gender" value="m" required>
                            <div class="fashion-card radio-style">
                                <div class="text-content">
                                    <h2 class="main-title">Men</h2>
                                </div>
                                <div class="image-container">
                                    <img src="image/banner-04.jpg" alt="Men's collection">
                                </div>
                            </div>
                        </label>
                    </div> 
                    </div>
            </div>
            <div class="step" id="step2">
                <h3>Step 2: Preferences and Style</h3>

                <div class="input-group">
                    <label>Style of interest (choose 1):</label>
                    <div class="selector-group" id="styleGroup">
                        <input type="radio" id="styleMinimal" name="styleSelection" value="Minimal" required>
                        <label for="styleMinimal">Minimal</label>

                        <input type="radio" id="styleVintage" name="styleSelection" value="Vintage">
                        <label for="styleVintage">Vintage</label>
                        
                        <input type="radio" id="styleStreet" name="styleSelection" value="Street">
                        <label for="styleStreet">Street</label>

                        <input type="radio" id="styleClassic" name="styleSelection" value="Classic">
                        <label for="styleClassic">Classic</label>
                    </div>
                    <input type="hidden" name="style" id="styleValue"> 
                </div>

                <div class="input-group">
                    <label>Occasion/Place (Choose 1):</label>
                    <div class="selector-group" id="occasionGroup">
                        <input type="radio" id="occasionWork" name="occasion" value="Work" required>
                        <label for="occasionWork">Go to work</label>

                        <input type="radio" id="occasionTravelVacation" name="occasion" value="TravelVacation">
                        <label for="occasionTravelVacation">Go on a trip/vacation</label>

                        <input type="radio" id="occasionSocialParty" name="occasion" value="SocialParty">
                        <label for="occasionSocialParty">Social events/parties</label>
                        
                        <input type="radio" id="occasionWorkoutStayinghome" name="occasion" value="WorkoutStayinghome">
                        <label for="occasionWorkoutStayinghome">Exercise/stay at home</label>
                    </div>
                </div>
            </div>
            <div class="form-actions">
                <button type="button" id="prevBtn" class="btn" style="display:none;">Back</button>
                <button type="button" id="nextBtn" class="btn primary-btn">Next</button>
                <button type="submit" id="submitBtn" class="btn primary-btn" style="display:none;">Find a set!</button>
            </div>
        </form>
    </div>

    <script src="pro.js"></script>
</body>
</html>