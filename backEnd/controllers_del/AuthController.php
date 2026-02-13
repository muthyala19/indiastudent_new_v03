<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

require_once '../models/User.php';
require_once '../config/database.php';
require_once '../utils/JWT.php';

$database = new Database();
$db = $database->getConnection();

$user = new User($db);

$data = json_decode(file_get_contents("php://input"));

if($_SERVER['REQUEST_METHOD'] === 'POST') {
    if(isset($data->route)) {
        switch($data->route) {
            case 'register':
                $user->username = $data->username;
                $user->email = $data->email;
                $user->password = $data->password;
                $user->referred_by = isset($data->referred_by) ? $data->referred_by : null;

                if($user->create()) {
                    http_response_code(201);
                    echo json_encode(array("message" => "User created successfully."));
                } else {
                    http_response_code(400);
                    echo json_encode(array("message" => "Unable to create user."));
                }
                break;

            case 'login':
                $user->email = $data->email;
                $email_exists = $user->emailExists();

                if($email_exists && password_verify($data->password, $user->password)) {
                    $token = JWT::encode([
                        "iss" => "your-domain.com",
                        "iat" => time(),
                        "exp" => time() + (60 * 60 * 24 * 7), // 1 week
                        "data" => [
                            "id" => $user->id,
                            "username" => $user->username,
                            "email" => $user->email,
                            "promo_code" => $user->promo_code
                        ]
                    ], 'your-secret-key');

                    http_response_code(200);
                    echo json_encode(array(
                        "message" => "Login successful",
                        "token" => $token,
                        "user" => [
                            "id" => $user->id,
                            "username" => $user->username,
                            "email" => $user->email,
                            "promo_code" => $user->promo_code
                        ]
                    ));
                } else {
                    http_response_code(401);
                    echo json_encode(array("message" => "Login failed."));
                }
                break;

            default:
                http_response_code(404);
                echo json_encode(array("message" => "Route not found."));
        }
    }
}
?>