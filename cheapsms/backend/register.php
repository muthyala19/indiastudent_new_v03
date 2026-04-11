<?php
require_once 'config.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendJsonResponse(false, 'Invalid request method');
}

// Validate required fields
$required = ['full_name', 'email', 'password', 'confirm_password', 'mobile', 'country', 'primary_service', 'sending_country', 'receiving_country'];
foreach ($required as $field) {
    if (empty($_POST[$field])) {
        sendJsonResponse(false, "Field {$field} is required");
    }
}

// Validate email
if (!filter_var($_POST['email'], FILTER_VALIDATE_EMAIL)) {
    sendJsonResponse(false, 'Invalid email address');
}

// Validate password
if ($_POST['password'] !== $_POST['confirm_password']) {
    sendJsonResponse(false, 'Passwords do not match');
}

if (strlen($_POST['password']) < 8) {
    sendJsonResponse(false, 'Password must be at least 8 characters');
}

$conn = getDBConnection();

// Check if email already exists
$stmt = $conn->prepare("SELECT id FROM users WHERE email = ?");
$stmt->bind_param("s", $_POST['email']);
$stmt->execute();
$result = $stmt->get_result();
if ($result->num_rows > 0) {
    sendJsonResponse(false, 'Email already registered');
}

// Hash password
$hashedPassword = password_hash($_POST['password'], PASSWORD_DEFAULT);

// Prepare data
$countryCode = $_POST['country_code'] ?? '+91';
$companyName = $_POST['company_name'] ?? '';
$companyLocation = $_POST['company_location'] ?? '';
$interestedServices = $_POST['interested_services'] ?? '';
$volumeEstimate = $_POST['volume_estimate'] ?? '';

// Insert user
$stmt = $conn->prepare("INSERT INTO users (full_name, email, password, country_code, mobile, country, company_name, company_location, primary_service, interested_services, volume_estimate, sending_country, receiving_country) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
$stmt->bind_param("sssssssssssss", 
    $_POST['full_name'], 
    $_POST['email'], 
    $hashedPassword, 
    $countryCode, 
    $_POST['mobile'], 
    $_POST['country'], 
    $companyName, 
    $companyLocation, 
    $_POST['primary_service'], 
    $interestedServices, 
    $volumeEstimate, 
    $_POST['sending_country'], 
    $_POST['receiving_country']
);

if (!$stmt->execute()) {
    sendJsonResponse(false, 'Database error: ' . $stmt->error);
}

$userId = $conn->insert_id;

// Create Razorpay Order
require_once 'razorpay/Razorpay.php'; // You need to download Razorpay PHP SDK

use Razorpay\Api\Api;

$api = new Api(RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET);
$orderData = [
    'receipt' => 'user_' . $userId,
    'amount' => 500, // 5 INR in paise
    'currency' => 'INR',
    'payment_capture' => 1
];

try {
    $razorpayOrder = $api->order->create($orderData);
    
    // Store order ID in database
    $stmt = $conn->prepare("UPDATE users SET razorpay_order_id = ? WHERE id = ?");
    $stmt->bind_param("si", $razorpayOrder['id'], $userId);
    $stmt->execute();
    
    sendJsonResponse(true, 'Registration successful', [
        'user_id' => $userId,
        'order_id' => $razorpayOrder['id'],
        'amount' => 5
    ]);
} catch (Exception $e) {
    sendJsonResponse(false, 'Payment initialization failed: ' . $e->getMessage());
}
?>