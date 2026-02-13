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
$promo_code = isset($_GET['promo_code']) ? $_GET['promo_code'] : '';

if(empty($promo_code)) {
    http_response_code(400);
    echo json_encode(array("success" => false, "message" => "Promo code is required"));
    exit();
}

// Get referral count by promo code
$referral_count = $user->getReferralCountByPromoCode($promo_code);

if($referral_count !== false) {
    http_response_code(200);
    echo json_encode(array(
        "success" => true,
        "promo_code" => $promo_code,
        "referral_count" => $referral_count
    ));
} else {
    http_response_code(404);
    echo json_encode(array(
        "success" => false,
        "message" => "No referrals found for this promo code"
    ));
}

?>