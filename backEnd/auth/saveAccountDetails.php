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

$userId = isset($_GET['userId']) ? $_GET['userId'] : '';
$accountHolder = isset($_GET['accountHolder']) ? $_GET['accountHolder'] : '';
$accountNumber = isset($_GET['accountNumber']) ? $_GET['accountNumber'] : '';
$ifscCode = isset($_GET['ifscCode']) ? $_GET['ifscCode'] : '';
$bankName = isset($_GET['bankName']) ? $_GET['bankName'] : '';

// echo $userId;
// Validate required fields
if (
    !empty($userId) &&
    !empty($accountHolder) &&
    !empty($accountNumber) &&
    !empty($ifscCode) &&
    !empty($bankName)
) {
    

     // First check if account already exists for this user
    if ($user->accountExists($userId)) {
        // http_response_code(201); // Conflict status code
        //echo json_encode(array("message" => "Account already exists for this user."));
        // Attempt to save account details
                // Get the saved account details
                $savedAccount = $user->getAccountDetails($userId);
                http_response_code(201);
                echo json_encode(array(
                    "message" => "Account already exists for this user..1",
                    "account" => $savedAccount
                ));
        exit();
    }else{
        // Set account properties
        $user->userId = $userId;
        $user->accountHolder = $accountHolder;
        $user->accountNumber = $accountNumber;
        $user->ifscCode = $ifscCode;
        $user->bankName = $bankName;
    }
    
    // Attempt to save account details
    if ($user->saveAccountDetails()) {
        http_response_code(201);
        echo json_encode(array(
            "message" => "Account details saved successfully.",
            "id" => $user->id
        ));
    } else {
        http_response_code(201);
        echo json_encode(array("message" => "Unable to save account details."));
    }
} else {
    http_response_code(201);
    echo json_encode(array("message" => "Unable to save account details. Data is incomplete."));
}
?>