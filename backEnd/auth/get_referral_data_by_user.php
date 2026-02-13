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

// Get referral code from query parameter
$referral_code = isset($_GET['referral_code']) ? $_GET['referral_code'] : '';

if(empty($referral_code)) {
    http_response_code(400);
    echo json_encode(array("message" => "Referral code is required."));
    exit();
}

// Get referrals by referral code
$stmt = $user->getReferralsByPromoCode($referral_code);
$num = $stmt->rowCount();

if($num > 0) {
    $referrals_arr = array();
    
    while ($row = $stmt->fetch(PDO::FETCH_ASSOC)){
        extract($row);
        
        $referral_item = array(
            "id" => $id,
            "name" => $username,
            "email" => $email,
            "phone" => "0",

            // "active" => $active,
            // "promo_code" => $promo_code,
            "referred_by" => $referred_by,
            "dateTimeOfRegister" => $created_at,
            // "updated_at" => $updated_at,
            // "trns_id" => $trns_id,
            // "upi_type" => $upi_type
        );
        
        array_push($referrals_arr, $referral_item);
    }
    
    http_response_code(200);
    echo json_encode(array(
        "success" => true,
        "count" => $num,
        "data" => $referrals_arr
    ));
} else {
    http_response_code(404);
    echo json_encode(array(
        "success" => false,
        "message" => "No referrals found for this promo code."
    ));
}
?>