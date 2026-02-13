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

$data = json_decode(file_get_contents("php://input"));


// $data = json_decode(file_get_contents("php://input"), true);
// print_r($data);
//echo json_encode($data);

if(!empty($data->email) && !empty($data->password)) {
    $user->email = $data->email;
    $user->password = $data->password;
    
    if($user->login($data->password)) {
        http_response_code(200);
        echo json_encode(array(
            "message" => "Login successful",
            "token" => $user->token,
            "user" => array(
                "id" => $user->id,
                "username" => $user->username,
                "email" => $user->email,
                "promocode" => $user->promo_code,
                "referred_by" => $user->referred_by,
                "active" => $user->active,
            )
        ));
    } else {
        http_response_code(401);
        echo json_encode(array("message" => "Login failed"));
    }
}
?>