<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:4200");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

$request = $_SERVER['REQUEST_URI'];
$method = $_SERVER['REQUEST_METHOD'];

switch ("$method $request") {
    case 'POST /api/auth/login':
    case 'POST /api/auth/login.php':
        require __DIR__ . '/login.php';
        break;
    default:
        http_response_code(404);
        echo json_encode(["message" => "Not found"]);
}
?>