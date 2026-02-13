<?php
header("Access-Control-Allow-Origin: http://localhost:4200");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

require_once '../config/database.php';
require_once '../models/user.php';

$database = new Database();
$db = $database->getConnection();
$user = new User($db);

// Get posted data
// $data = json_decode(file_get_contents("php://input"));
$transaction_id = isset($_GET['transaction_id']) ? $_GET['transaction_id'] : '';
$status = isset($_GET['status']) ? $_GET['status'] : '';
$user_name = isset($_GET['user_name']) ? $_GET['user_name'] : '';
$user_id = isset($_GET['user_id']) ? $_GET['user_id'] : '';
$date = isset($_GET['date']) ? $_GET['date'] : '';
$user_type = isset($_GET['user_type']) ? $_GET['user_type'] : '';
$referred_by = isset($_GET['referred_by']) ? $_GET['referred_by'] : '';
$commission = isset($_GET['commission']) ? $_GET['commission'] : '';
$amount = isset($_GET['amount']) ? $_GET['amount'] : '';

if(!empty($transaction_id) && !empty($status) && !empty($user_name)) {
    $user->transaction_id = $transaction_id;
    $user->status = $status;
    $user->user_name = $user_name;
    $user->user_id = $user_id;
    $user->date = $date;
    $user->user_type = $user_type;
    $user->referred_by = $referred_by;
    $user->commission = $commission;
    $user->amount = $amount;
    
    // Generate a unique promo code (you can customize this)
    $user->promo_code = substr(md5(uniqid(rand(), true)), 0, 10);
    $promo_code =  $user->createTransaction();
    // if($user->createTransaction()) {
    if($promo_code) {
        http_response_code(201);
        echo json_encode(array(
            "success" => true,
            "message" => "User registered successfully",
            "user" => array(
                // "transaction_id" => $transaction_id->transaction_id,
                "status" => $user->status, //enum('pending','success','failed')
                "user_name" => $user->user_name,
                "user_id" => $user->user_id,
                "promo_core" => $promo_code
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