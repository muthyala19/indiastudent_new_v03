<?php
header("Access-Control-Allow-Origin: http://localhost:4200");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");



$to      = 'muthyala19@gmail.com';
$subject = 'Test mail from PHP mail()';
$message = "<html><body><h2>Hello from PHP</h2><p>This is an HTML test mail.</p></body></html>";
$headers  = "MIME-Version: 1.0\r\n";
$headers .= "Content-type: text/html; charset=UTF-8\r\n";
$headers .= "From: Sender Name <muthyala.designer@gmail.com>\r\n";
$headers .= "Reply-To: muthyala.designer@gmail.com\r\n";

$ok = mail($to, $subject, $message, $headers);

if ($ok) {
    echo "Mail sent successfully.";
} else {
    echo "Failed to send mail. Check your SMTP/mailserver settings in php.ini (SMTP/smtp_port) or use an SMTP library like PHPMailer.";
}



require_once '../config/database.php';
require_once '../models/actions.php';
$database = new Database();
$db = $database->getConnection();

$actions = new Actions($db);

// Get input (Angular will send user_id in body or query)
// $data = json_decode(file_get_contents("php://input"));
$user_id = '21';
// if (!empty($data->user_id)) {
if (!empty($user_id)) {
    $actions->id = $user_id;



    $to      = 'muthyala19@gmail.com';
    $subject = 'the subject';
    $message = 'hello';
    $headers = 'From: muthyala.designer@gmail.com'       . "\r\n" .
                 'Reply-To: muthyala.designer@gmail.com' . "\r\n" .
                 'X-Mailer: PHP/' . phpversion();

    mail($to, $subject, $message, $headers);















    // fetch email from user model
    $stmt = $actions->getUserById();
    $row = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($row) {
        // $email = $row['email'];
        // $username = $row['username'];
        $email = 'muthyala.designer@gmail.com  ';
        $username = 'naresh';

        // Generate secure token
        $token = bin2hex(random_bytes(32));
        $expiry = date("Y-m-d H:i:s", strtotime("+1 hour"));

        // Save token in DB (use another table for reset requests)
        // $query = "INSERT INTO password_resets (user_id, token, expiry) VALUES (:user_id, :token, :expiry)";
        // $stmt2 = $db->prepare($query);
        // $stmt2->execute([
        //     ':user_id' => $user->id,
        //     ':token' => $token,
        //     ':expiry' => $expiry
        // ]);

        $resetLink = "http://localhost:4200/reset-password?token=" . $token;

        // Email content
        $subject = "Password Reset Request";
        $message = "
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; background: #f9f9f9; padding:20px; }
            .container { max-width: 600px; background: #fff; padding: 20px; border-radius: 8px; box-shadow:0 2px 5px rgba(0,0,0,0.1); }
            h2 { color: #333; }
            .btn { display:inline-block; padding:12px 20px; background:#007bff; color:#fff; text-decoration:none; border-radius:5px; margin-top:15px; }
            .footer { margin-top:20px; font-size:12px; color:#888; }
          </style>
        </head>
        <body>
          <div class='container'>
            <h2>Hello, $username 👋</h2>
            <p>We received a request to reset your password.</p>
            <p>Click the button below to set a new password. This link will expire in 1 hour.</p>
            <a href='$resetLink' class='btn'>Reset Password</a>
            <p>If you didn’t request this, ignore this email.</p>
            <div class='footer'>
              <p>Thanks,<br>Your Website Team</p>
            </div>
          </div>
        </body>
        </html>";

        $headers = "MIME-Version: 1.0" . "\r\n";
        $headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
        $headers .= "From: Your Website <muthyala19@gmail.com>" . "\r\n";

        if (mail($email, $subject, $message, $headers)) {
            http_response_code(200);
            echo json_encode(["message" => "Password reset email sent successfully."]);
        } else {
            http_response_code(500);
            echo json_encode(["message" => "Failed to send email."]);
        }
    } else {
        http_response_code(404);
        echo json_encode(["message" => "User not found."]);
    }
} else {
    http_response_code(400);
    echo json_encode(["message" => "User ID is required."]);
}
















use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require __DIR__ . '/vendor/autoload.php';  // <- loads PHPMailer

$mail = new PHPMailer(true);

try {
    $mail->isSMTP();
    $mail->Host       = 'smtp.hostinger.com';
    $mail->SMTPAuth   = true;
    $mail->Username   = 'sales@test.indiastudent.com';   // your Hostinger email
    $mail->Password   = '192@Sales';
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = 465;

    $mail->setFrom('sales@test.indiastudent.com', 'API Mailer');
    $mail->addAddress('muthyala19@gmail.com');

    $mail->isHTML(true);
    $mail->Subject = 'Test API Email';
    $mail->Body    = '<h1>Hello from API folder</h1>';

    $mail->send();
    echo 'Email sent successfully';
} catch (Exception $e) {
    echo "Email could not be sent. Error: {$mail->ErrorInfo}";
}