<?php
require_once 'config.php';
require_once 'razorpay/Razorpay.php';

use Razorpay\Api\Api;

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendJsonResponse(false, 'Invalid request method');
}

$paymentId = $_POST['razorpay_payment_id'] ?? '';
$orderId = $_POST['razorpay_order_id'] ?? '';
$signature = $_POST['razorpay_signature'] ?? '';
$userId = $_POST['user_id'] ?? '';

if (empty($paymentId) || empty($orderId) || empty($signature) || empty($userId)) {
    sendJsonResponse(false, 'Missing payment information');
}

$conn = getDBConnection();

// Verify signature
$api = new Api(RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET);

try {
    $attributes = [
        'razorpay_order_id' => $orderId,
        'razorpay_payment_id' => $paymentId,
        'razorpay_signature' => $signature
    ];
    
    $api->utility->verifyPaymentSignature($attributes);
    
    // Update payment status
    $stmt = $conn->prepare("UPDATE users SET razorpay_payment_id = ?, payment_status = 'completed', amount_paid = 5.00 WHERE id = ?");
    $stmt->bind_param("si", $paymentId, $userId);
    $stmt->execute();
    
    // Create demo account
    $demoUsername = 'demo_' . $userId . '_' . time();
    $demoPassword = bin2hex(random_bytes(8));
    $demoApiKey = bin2hex(random_bytes(16));
    $expiresAt = date('Y-m-d H:i:s', strtotime('+' . DEMO_ACCOUNT_EXPIRY_DAYS . ' days'));
    
    $stmt = $conn->prepare("INSERT INTO demo_accounts (user_id, demo_username, demo_password, demo_api_key, expires_at) VALUES (?, ?, ?, ?, ?)");
    $stmt->bind_param("issss", $userId, $demoUsername, $demoPassword, $demoApiKey, $expiresAt);
    $stmt->execute();
    
    // Store in session for dashboard access
    $_SESSION['user_id'] = $userId;
    $_SESSION['demo_username'] = $demoUsername;
    $_SESSION['demo_password'] = $demoPassword;
    
    sendJsonResponse(true, 'Payment verified successfully');
    
} catch (Exception $e) {
    // Update failed payment
    $stmt = $conn->prepare("UPDATE users SET payment_status = 'failed' WHERE id = ?");
    $stmt->bind_param("i", $userId);
    $stmt->execute();
    
    sendJsonResponse(false, 'Signature verification failed: ' . $e->getMessage());
}
?>