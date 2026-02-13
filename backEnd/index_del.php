<?php
// // Set headers for CORS and JSON responses
// header("Access-Control-Allow-Origin: *");
// header("Content-Type: application/json; charset=UTF-8");
// header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
// header("Access-Control-Max-Age: 3600");
// header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

// // Handle preflight OPTIONS request
// if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
//     http_response_code(200);
//     exit();
// }

// // Include necessary files
// require_once __DIR__ . '/config/database.php';
// require_once __DIR__ . '/models/user.php';

// // Get the requested URL
// $request_uri = $_SERVER['REQUEST_URI'];
// $base_path = '/api/'; // Adjust based on your installation
// $request_path = str_replace($base_path, '', parse_url($request_uri, PHP_URL_PATH));

// // Route the request
// switch ($request_path) {
//     case 'auth/login':
//         require __DIR__ . '/auth/login.php';
//         break;
//     case 'auth/register':
//         require __DIR__ . '/auth/register.php';
//         break;
//     case 'users':
//         // Example protected endpoint
//         // require __DIR__ . '/middleware/authenticate.php'; // JWT verification
//         require __DIR__ . '/models/users.php';
//         break;
//     default:
//         http_response_code(404);
//         echo json_encode(array("message" => "Endpoint not found"));
//         break;
// }























// Enable error reporting for debugging (remove in production)
ini_set('display_errors', 1);
error_reporting(E_ALL);

// Headers for CORS and JSON responses
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Check if required files exist before including
$required_files = [
    __DIR__ . '/config/database.php',
    __DIR__ . '/models/user.php'
];

foreach ($required_files as $file) {
    if (!file_exists($file)) {
        http_response_code(500);
        echo json_encode(["message" => "Server configuration error", "error" => "Missing file: " . basename($file)]);
        exit();
    }
}

// Include necessary files
require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/models/user.php';

// Get request path
$request_uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$base_path = '/api/';
$request_path = str_replace($base_path, '', $request_uri);

// Remove trailing slash
$request_path = rtrim($request_path, '/');

// Route the request
try {
    switch ($request_path) {
        case 'auth/login':
            require __DIR__ . '/auth/login.php';
            break;
            
        // case 'auth/register':
        //     require __DIR__ . '/auth/register.php';
        //     break;
            
        case 'users':
            // Example protected endpoint
            require __DIR__ . '/middleware/authenticate.php'; // JWT verification
            require __DIR__ . '/routes/users.php';
            break;
            
        default:
            http_response_code(404);
            echo json_encode(["message" => "Endpoint not found", "requested_path" => $request_path]);
            break;
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "message" => "Server error",
        "error" => $e->getMessage()
    ]);
}

?>