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

$promo_code = isset($_GET['promo_code']) ? $_GET['promo_code'] : '';

if(!empty($promo_code)) {
    // Find the user who has this promo code as their promo_code
    $referrer = $user->getUserByPromoCode($promo_code);
    
    if($referrer) {
        http_response_code(200);
        echo json_encode(array(
            "success" => true,
            "referrer" => array(
                "id" => $referrer['id'],
                "name" => $referrer['username'],
                "email" => $referrer['email']
            )
        ));
    } else {
        http_response_code(404);
        echo json_encode(array("success" => false, "message" => "No user found with this promo code"));
    }
} else {
    http_response_code(400);
    echo json_encode(array("success" => false, "message" => "Promo code is required"));
}
?>