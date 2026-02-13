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

// call function that gets all commissions
$stmt = $user->getCommissions();   // 👈 create this function inside user.php
$num  = $stmt->rowCount();

if ($num > 0) {
    $commissions_arr = array();

    while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
        $commissions_arr[] = array(
            "id"         => $row['id'],
            "user_id"    => $row['user_id'],
            "user_name"  => $row['user_name'],
            "referName"  => $row['referName'],
            "date"       => $row['date'],
            "commission" => $row['commission'],  // amount
            "settlement" => $row['settlement']   // pending/done
        );
    }

    http_response_code(200);
    echo json_encode($commissions_arr);
} else {
    http_response_code(404);
    echo json_encode(array("message" => "No commissions found."));
}
?>
