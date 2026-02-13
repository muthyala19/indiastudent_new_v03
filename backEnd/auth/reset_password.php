<?php
header("Access-Control-Allow-Origin: http://localhost:4200");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

require_once '../config/database.php';
require_once '../models/user.php';

$database = new Database();
$db = $database->getConnection();

$user = new User($db);

// Get promo code from query parameter
$get_email = isset($_GET['email']) ? $_GET['email'] : '';
$get_url = isset($_GET['url']) ? $_GET['url'] : '';
$get_name = isset($_GET['name']) ? $_GET['name'] : '';

echo $get_url;

$email = $get_email; //'muthyala19@gmail.com';
$username = $get_name;//'Naresh';
$resetLink =  $get_url; //"http://localhost:4200/reset-password?token=" . $token;
//$token = bin2hex(random_bytes(32)); // Example token

// Email subject & body
$subject = "Password Reset Request - IndiaStudent.com";
$message = "
<!DOCTYPE html>
<html>
<head>
  <meta charset='UTF-8'>
  <title>Password Reset</title>
  <style>
    body { font-family: Arial, sans-serif; background-color: #f4f4f4; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 20px auto; background: #ffffff; border-radius: 8px; padding: 25px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
    h2 { color: #333; margin-bottom: 15px; }
    p { font-size: 15px; color: #555; line-height: 1.6; }
    .btn { display: inline-block; padding: 12px 24px; background: #007bff; color: #ffffff !important; font-size: 16px; border-radius: 5px; text-decoration: none; margin-top: 20px; }
    .footer { margin-top: 30px; font-size: 12px; color: #888; text-align: center; }
  </style>
</head>
<body>
  <div class='container'>
    <h2>Hello, $username 👋</h2>
    <p>We received a request to reset your password for your <b>IndiaStudent.com</b> account.</p>
    <p>Please click the button below to set a new password. This link will expire in <b>1 hour</b>.</p>
    <p style='text-align:center;'>
      <a href='$resetLink' class='btn'>Reset Password</a>
    </p>
    <p>If you did not request this, you can safely ignore this email. Your password will remain unchanged.</p>
    <div class='footer'>
      <p>Thank you,<br>IndiaStudent.com Team</p>
    </div>
  </div>
</body>
</html>";

// Headers
$headers  = "MIME-Version: 1.0" . "\r\n";
$headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
$headers .= "From: IndiaStudent.com <info@indiastudent.com>" . "\r\n";

// Send email
if (mail($email, $subject, $message, $headers)) {
    http_response_code(200);
    echo json_encode(["message" => "Password reset email sent successfully."]);
} else {
    http_response_code(500);
    echo json_encode(["message" => "Failed to send email."]);
}
?>