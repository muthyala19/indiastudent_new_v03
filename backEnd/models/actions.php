<?php
class Actions {
    private $conn;
    private $table_name = "users";

    public $id;
    public $username;
    public $email;
    public $password;
    public $promo_code;
    public $referred_by;
    public $token; // Added for JWT token support
    public $active;
    public $trns_id;
    public $upi_type; 
    
    public $phone; 
        
    public $userId; 
    public $accountHolder; 
    public $accountNumber; 
    public $ifscCode; 
    public $bankName;
    
    
    public $transaction_id;




    public function __construct($db) {
        $this->conn = $db;
    }


    public function getUserById() {
        $query = "SELECT id, username, email FROM users WHERE id = :id LIMIT 1";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":id", $this->id);
        $stmt->execute();
        return $stmt;
    }
}

?>