<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

// Include database connection and user module
require_once '../config/database.php';
require_once '../models/user.php';

$database = new Database();
$db = $database->getConnection();

$user = new User($db);


// Get posted data
// $data = json_decode(file_get_contents("php://input"));
$email = isset($_GET['email']) ? $_GET['email'] : '';
$password = isset($_GET['password']) ? $_GET['password'] : '';

// Validate required data
if (
    !empty($email) &&
    !empty($password) 
    // && !empty($confirm_password)
) {
    // Check if passwords match
    // if ($data->new_password !== $data->confirm_password) {
    //     http_response_code(400);
    //     echo json_encode(array("message" => "Passwords do not match."));
    //     exit();
    // }

    // Set user properties
    $user->email = $email;
    $user->password = $password;

    // Update password
    if ($user->updatePwd()) {
        http_response_code(200);
        echo json_encode(array("message" => "Password updated successfully."));
    } else {
        http_response_code(503);
        echo json_encode(array("message" => "Unable to update password. Email may not exist."));
    }
} else {
    http_response_code(400);
    echo json_encode(array("message" => "Unable to update password. Data is incomplete."));
}
?>