<?php
    $open_connect = 1;
    require('connect.php');

    if(isset($_POST['username_account']) && isset($_POST['email_account']) &&isset($_POST['password_account'])){
        $username_account = htmlspecialchars(mysqli_real_escape_string($conn, $_POST['username_account']));
        $email_account = htmlspecialchars(mysqli_real_escape_string($conn, $_POST['email_account']));
        $password_account = htmlspecialchars(mysqli_real_escape_string($conn, $_POST['password_account']));

        if(empty($username_account)){
            die(header('Location: form-login.php'));
        }elseif(empty($email_account)){
            die(header('Location: form-login.php'));
        }elseif(empty($password_account)){
            die(header('Location: form-login.php'));
        }else{
            $query_check_email_account = "SELECT email_account FROM account WHERE email_account = '$email_account'";
            $call_back_query_email_account = mysqli_query($conn, $query_check_email_account);
            if(mysqli_num_rows($call_back_query_email_account) > 0){
                die(header('Location: form-login.php'));
            }else{
             $query_create_account = "INSERT INTO account VALUES('', '$username_account', '$email_account', '$password_account', 'member', 'default_images.jpg')";
             $call_back_create_account = mysqli_query($conn, $query_create_account);
             if($call_back_create_account){
                die(header('Location: form-login.php'));
             }else{
                die(header('Location: form-login.php'));
             }   
            }
        }
    }else{
        die(header('Location: form-login.php'));
    }
?>