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

$email = isset($_GET['email']) ? $_GET['email'] : '';

if(!empty($email)) {
    // Check if email exists in database
    if($user->checkEmailExists($email)) {
        http_response_code(200);
        echo json_encode(array(
            "success" => true,
            "exists" => true,
            "message" => "Email already exists"
        ));
    } else {
        http_response_code(200);
        echo json_encode(array(
            "success" => true,
            "exists" => false,
            "message" => "Email is available"
        ));
    }
} else {
    http_response_code(400);
    echo json_encode(array("success" => false, "message" => "Email is required"));
}

?>