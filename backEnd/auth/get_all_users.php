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

$stmt = $user->getAllUsersWithReferralCount(); 
$num = $stmt->rowCount();

if($num > 0) {
    $users_arr = array();
    
    while ($row = $stmt->fetch(PDO::FETCH_ASSOC)){
        extract($row);
        
        $user_item = array(
            "id" => $id,
            "username" => $username,
            "email" => $email,
            "active" => $active,
            "promo_code" => $promo_code,
            "promo_code" => $promo_code,
            "referred_by" => $referred_by,
            "referral_count" => $referral_count,
            "created_at" => $created_at,
            "trns_id" => $trns_id,
            "upi_type" => $upi_type
        );
        
        array_push($users_arr, $user_item);
    }
    
    http_response_code(200);
    echo json_encode($users_arr);
} else {
    http_response_code(404);
    echo json_encode(array("message" => "No users found."));
}
?>