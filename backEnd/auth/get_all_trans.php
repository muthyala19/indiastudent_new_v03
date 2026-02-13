<?php
header("Access-Control-Allow-Origin: http://localhost:4200");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

require_once '../config/database.php';
require_once '../models/user.php';

// DB connection
$database = new Database();
$db = $database->getConnection();

// create User object
$user = new User($db);

// call function that gets all transactions
$stmt = $user->getTransactions();   // 👈 make sure this function is in user.php
$num  = $stmt->rowCount();

if ($num > 0) {
    $transactions_arr = array();

    while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
        $transactions_arr[] = array(
            "id"             => $row['id'],
            "transaction_id" => $row['transaction_id'],
            "status"         => $row['status'],
            "user_name"      => $row['user_name'],
            "user_id"        => $row['user_id'],
            "date"           => $row['date'],
            "amount"          => $row['amount']
        );
    }

    http_response_code(200);
    echo json_encode($transactions_arr);
} else {
    http_response_code(404);
    echo json_encode(array("message" => "No transactions found."));
}
?>
