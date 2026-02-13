<?php
require_once 'config.php';
require_once 'razorpay-php/Razorpay.php';

use Razorpay\Api\Api;

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Create response array
$response = array('success' => false, 'message' => '', 'order' => null, 'key' => RAZORPAY_KEY_ID);

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get POST data
    $data = json_decode(file_get_contents('php://input'), true);
    
    if (isset($data['amount']) && isset($data['currency']) && isset($data['receipt'])) {
        $amount = $data['amount'];
        $currency = $data['currency'];
        $receipt = $data['receipt'];
        
        try {
            // Initialize Razorpay API
            $api = new Api(RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET);
            
            // Create order
            $order = $api->order->create(array(
                'receipt' => $receipt,
                'amount' => $amount,
                'currency' => $currency,
                'payment_capture' => 1 // Auto capture payment
            ));
            
            $response['success'] = true;
            $response['order'] = array(
                'id' => $order->id,
                'amount' => $order->amount,
                'currency' => $order->currency,
                'receipt' => $order->receipt
            );
            $response['message'] = 'Order created successfully';
            
        } catch (Exception $e) {
            $response['message'] = 'Error creating order: ' . $e->getMessage();
        }
    } else {
        $response['message'] = 'Missing required parameters';
    }
} else {
    $response['message'] = 'Invalid request method';
}

echo json_encode($response);
?>