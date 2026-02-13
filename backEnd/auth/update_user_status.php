<?php
header("Access-Control-Allow-Origin: http://localhost:4200");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");


header("Access-Control-Allow-Origin: http://localhost:4200");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

require_once '../config/database.php';
require_once '../models/user.php';

$database = new Database();
$db = $database->getConnection();

$user = new User($db);

// $data = json_decode(file_get_contents("php://input"));
$id = isset($_GET['id']) ? $_GET['id'] : '';
$active = isset($_GET['active']) ? $_GET['active'] : '';


// if(!empty($data->id) && !empty($data->status)) {
// if(!empty($id) && !empty($active)) {
if($id!='' && $active!='') {
    // if($user->updateUserStatus($data->id, $data->status)) {
    if($user->updateUserStatus($id, $active)) {
        http_response_code(200);
        echo json_encode(array("message" => "User status updated."));
    } else {
        http_response_code(503);
        echo json_encode(array("message" => "Unable to update user status."));
    }
} else {
    http_response_code(400);
    echo json_encode(array("message" => "Incomplete data."));
}
?>