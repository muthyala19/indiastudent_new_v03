<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'PHPMailer/src/Exception.php';
require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/SMTP.php';

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

$data = json_decode(file_get_contents("php://input"), true);

$name     = $data['username'];
$email    = $data['email'];
$phone    = $data['phone'];
$city     = $data['city'];
$district = $data['district'];
$state    = $data['state'];

$mail = new PHPMailer(true);

try {
    // SMTP Configuration
    $mail->isSMTP();
    $mail->Host       = 'smtp.hostinger.com';
    $mail->SMTPAuth   = true;
    $mail->Username   = 'sales@indiastudent.com'; // Hostinger email
    $mail->Password   = 'Ramkumar108@';            // Email password
    $mail->SMTPSecure = 'tls';
    $mail->Port       = 587;

    // Email Headers
    $mail->setFrom('sales@indiastudent.com', 'Website Registration');
    $mail->addAddress('Indiastudent.com@gmail.com'); // Receiver
    $mail->addReplyTo($email, $name);

    // Email Content
    $mail->isHTML(false);
    $mail->Subject = "New Registration from $name";
    $mail->Body    = "
Name: $name
Email: $email
Phone: $phone
City: $city
District: $district
State: $state
";

    $mail->send();

    echo json_encode([
        "status" => "success",
        "message" => "Email sent successfully"
    ]);

} catch (Exception $e) {
    echo json_encode([
        "status" => "error",
        "message" => "Mail Error: {$mail->ErrorInfo}"
    ]);
}
?>