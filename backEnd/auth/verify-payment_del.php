<?php
require_once 'config.php';
require_once 'razorpay-php/Razorpay.php';

use Razorpay\Api\Api;

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Create response array
$response = array('success' => false, 'message' => '');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get POST data
    $data = json_decode(file_get_contents('php://input'), true);
    
    if (isset($data['razorpay_payment_id']) && 
        isset($data['razorpay_order_id']) && 
        isset($data['razorpay_signature'])) {
        
        $paymentId = $data['razorpay_payment_id'];
        $orderId = $data['razorpay_order_id'];
        $signature = $data['razorpay_signature'];
        
        // Verify payment signature
        $generatedSignature = hash_hmac('sha256', $orderId . '|' . $paymentId, RAZORPAY_KEY_SECRET);
        
        if ($generatedSignature === $signature) {
            // Payment signature is valid
            
            try {
                // Initialize Razorpay API
                $api = new Api(RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET);
                
                // Fetch payment details
                $payment = $api->payment->fetch($paymentId);
                
                if ($payment->status === 'captured') {
                    // Payment successful
                    $response['success'] = true;
                    $response['message'] = 'Payment verified successfully';
                    $response['payment_id'] = $paymentId;
                    $response['order_id'] = $orderId;
                    
                    // Here you can update your database with payment details
                    // savePaymentDetails($paymentId, $orderId, $payment->amount, $payment->currency, $payment->status);
                    
                } else {
                    $response['message'] = 'Payment not captured';
                }
                
            } catch (Exception $e) {
                $response['message'] = 'Error verifying payment: ' . $e->getMessage();
            }
        } else {
            $response['message'] = 'Invalid payment signature';
        }
    } else {
        $response['message'] = 'Missing payment parameters';
    }
} else {
    $response['message'] = 'Invalid request method';
}

echo json_encode($response);
?>