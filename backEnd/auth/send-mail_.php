<?php
header("Access-Control-Allow-Origin: http://localhost:4200");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");

$data = json_decode(file_get_contents("php://input"), true);

$name = $data['username'];
$email = $data['email'];
$phone = $data['phone'];
$city = $data['city'];
$district = $data['district'];
$state = $data['state'];

$to = "muthyala19@gmail.com";
//$to = "Indiastudent.com@gmail.com";
$subject = "New Registration from $name";

$message = "
Name: $name
Email: $email
Phone: $phone
City: $city
District: $district
State: $state
";

$headers = "From: noreply@yourdomain.com";
mail("muthyala19@gmail.com", '$subject', '$message', "From: info@indiastudent.com");

mail($to, $subject, $message, $headers);

echo json_encode(["status" => "success"]);
?>