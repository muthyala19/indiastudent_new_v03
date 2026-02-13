<?php
header("Access-Control-Allow-Origin: http://localhost:4200");
// header("Access-Control-Allow-Origin: https://indiastudent.com");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

require_once '../config/database.php';
require_once '../models/user.php';

$database = new Database();
$db = $database->getConnection();

$user = new User($db);

// $data = json_decode(file_get_contents("php://input"));
// echo file_get_contents("php://input");
// echo $data;
// echo '-----------';
$username = isset($_GET['username']) ? $_GET['username'] : '';
$email = isset($_GET['email']) ? $_GET['email'] : '';
$password = isset($_GET['password']) ? $_GET['password'] : '';
$refer_code = isset($_GET['refer_code']) ? $_GET['refer_code'] : '';
$trns_id = isset($_GET['trns_id']) ? $_GET['trns_id'] : '';
$upi_type = isset($_GET['upi_type']) ? $_GET['upi_type'] : '';
$phone = isset($_GET['phone']) ? $_GET['phone'] : '';
$created_at = isset($_GET['created_at']) ? $_GET['created_at'] : '';

if(!empty($username) && !empty($email) && !empty($password)) {
    $user->username = $username;
    $user->email = $email;
    $user->password = $password;
    $user->referred_by = $refer_code;
    $user->trns_id = $trns_id;
    $user->upi_type = $upi_type;
    $user->phone = $phone;
    $user->created_at = $created_at;
// if(!empty($data->username) && !empty($data->email) && !empty($data->password)) {
//     $user->username = $data->username;
//     $user->email = $data->email;
//     $user->password = $data->password;
    
    // Generate a unique promo code (you can customize this)
    $user->promo_code = substr(md5(uniqid(rand(), true)), 0, 10);
    // register.php?username=adfasd&email=sadfa@fdgdfsg.asdf&password=123123&refer_code=JANESM22
    if($user->create()) {
        http_response_code(200);
        echo json_encode(array(
            "success" => true,
            "message" => "User registered successfully",
            "user" => array(
                "id" => $user->id,
                "username" => $user->username,
                "email" => $user->email,
                 "promo_code" => $user->promo_code,
                "refer_code" => $user->referred_by,
                "phone" => $user->phone
                // "created_at" => $created_at->created_at
            )
        ));
    } else {
        http_response_code(503);
        echo json_encode(array("success" => false, "message" => "Unable to register user"));
    }
} else {
    http_response_code(400);
    echo json_encode(array("success" => false, "message" => "Incomplete data"));
}
?>