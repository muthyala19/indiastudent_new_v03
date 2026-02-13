<?php
#[\AllowDynamicProperties]
class User {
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
    public $created_at;
    public $date;

    public $user_type;

    public $commissionAmount;




    public function __construct($db) {
        $this->conn = $db;
    }

    // Existing create method
    public function create() {
        $query = "INSERT INTO " . $this->table_name . " 
                SET username = :username, 
                    email = :email, 
                    password = :password, 
                    promo_code = :promo_code, 
                    referred_by = :referred_by,
                    trns_id = :trns_id,
                    upi_type = :upi_type,
                    phone = :phone,
                    created_at = :created_at";

        $stmt = $this->conn->prepare($query);

        // Sanitize
        $this->username = htmlspecialchars(strip_tags($this->username));
        $this->phone = htmlspecialchars(strip_tags($this->phone));
        $this->email = htmlspecialchars(strip_tags($this->email));
        $this->password = password_hash($this->password, PASSWORD_BCRYPT);
        $this->promo_code = $this->generatePromoCode();
        $this->referred_by = htmlspecialchars(strip_tags($this->referred_by));
        $this->created_at = htmlspecialchars(strip_tags($this->created_at));

        // Bind values
        $stmt->bindParam(":username", $this->username);
        $stmt->bindParam(":phone", $this->phone);
        $stmt->bindParam(":email", $this->email);
        $stmt->bindParam(":password", $this->password);
        $stmt->bindParam(":promo_code", $this->promo_code);
        $stmt->bindParam(":referred_by", $this->referred_by);
        $stmt->bindParam(":trns_id", $this->trns_id);
        $stmt->bindParam(":upi_type", $this->upi_type);
        $stmt->bindParam(":created_at", $this->created_at);

        // echo $stmt;

        // if($stmt->execute()) {
        //     return true;
        // }
         try {
            if($stmt->execute()) {
                 $this->id = $this->conn->lastInsertId();
                
                // Add commission record if user was referred by someone
                if (!empty($this->referred_by)) {
                    // $this->addCommissionRecord();
                    $this->emailExists();
                }
                return true;
            }
        } catch (PDOException $e) {
            // Handle specific error codes
            if($e->getCode() == '23000') { // Integrity constraint violation
                if(strpos($e->getMessage(), 'email') !== false) {
                    throw new Exception("Email already exists");
                }
                if(strpos($e->getMessage(), 'username') !== false) {
                    throw new Exception("Username already exists");
                }
            }
           
            throw $e; // Re-throw if not a duplicate entry error
        }
        return false;
    }

    // Add commission record for the referrer
    private function addCommissionRecord($username, $commission) {
        // Get referrer's details
        $referrer = $this->getUserByUsername($this->referred_by);
        
        if ($referrer) {
            $query = "INSERT INTO commissions 
                    SET user_id = :user_id, 
                        user_name = :user_name, 
                        referName = :referName, 
                        date = CURDATE(), 
                        commission = :commission, 
                        settlement = 'pending'";
            
            $stmt = $this->conn->prepare($query);
            
            // Commission amount (you can adjust this as needed)
            $commissionAmount = $commission; //15400.00; // Example amount
            
            // Bind values
            $stmt->bindParam(":user_id", $referrer['id']);
            $stmt->bindParam(":user_name", $referrer['username']);
            $stmt->bindParam(":referName", $username);
            // $stmt->bindParam(":referName", $this->username);
            $stmt->bindParam(":commission", $commissionAmount);
            
            $stmt->execute();
        }
    }

    // Get user by username
    public function getUserByUsername($username) {
        $query = "SELECT id, username FROM " . $this->table_name . " WHERE promo_code = :promo_code LIMIT 1";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":promo_code", $username);
        $stmt->execute();
        
        if ($stmt->rowCount() > 0) {
            return $stmt->fetch(PDO::FETCH_ASSOC);
        }
        
        return false;
    }

    // Login method - NEW
    public function login($inputPassword) {
        // First check if email exists
        if (!$this->emailExists()) {
            return false;
        }

        // Then verify password
        if (password_verify($inputPassword, $this->password)) {
            // Generate token for session
            $this->generateToken();
            return true;
        }
        
        return false;
    }

    // Existing emailExists method
    public function emailExists() {
        $query = "SELECT id, username, password, promo_code, active, referred_by 
                FROM " . $this->table_name . " 
                WHERE email = ? 
                LIMIT 0,1";

        $stmt = $this->conn->prepare($query);
        $this->email = htmlspecialchars(strip_tags($this->email));
        $stmt->bindParam(1, $this->email);
        $stmt->execute();
        $num = $stmt->rowCount();

        if($num > 0) {
            $row = $stmt->fetch(PDO::FETCH_ASSOC);
            $this->id = $row['id'];
            $this->username = $row['username'];
            $this->password = $row['password'];
            $this->promo_code = $row['promo_code'];
            $this->referred_by = $row['referred_by'];
            $this->active = $row['active'];
            return true;
        }
        return false;
    }

    // Generate JWT token - NEW
    private function generateToken() {
        $header = json_encode(['typ' => 'JWT', 'alg' => 'HS256']);
        $payload = json_encode([
            'user_id' => $this->id,
            'username' => $this->username,
            'email' => $this->email,
            'promo_code' => $this->promo_code,
            'referred_by' => $this->referred_by,
            'exp' => time() + (60 * 60 * 24) // Token expires in 24 hours
        ]);

        $base64UrlHeader = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($header));
        $base64UrlPayload = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($payload));

        $signature = hash_hmac('sha256', $base64UrlHeader . "." . $base64UrlPayload, 'your-secret-key', true);
        $base64UrlSignature = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($signature));

        $this->token = $base64UrlHeader . "." . $base64UrlPayload . "." . $base64UrlSignature;
    }

    // Existing promo code generator
    private function generatePromoCode() {
        $characters = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        $promo_code = 'NUT';
        for ($i = 0; $i < 8; $i++) {
            $promo_code .= $characters[rand(0, strlen($characters) - 1)];
        }
        return $promo_code;
    }

    public function getUserByPromoCode($promo_code) {
        $query = "SELECT id, username, email FROM users WHERE promo_code = ? LIMIT 1";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(1, $promo_code);
        $stmt->execute();
        
        if($stmt->rowCount() > 0) {
            return $stmt->fetch(PDO::FETCH_ASSOC);
        }
        
        return false;
    }
    public function getReferralCountByPromoCode($promo_code) {
        $query = "SELECT COUNT(id) as referral_count FROM users WHERE referred_by = :promo_code";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':promo_code', $promo_code);
        
        try {
            $stmt->execute();
            $row = $stmt->fetch(PDO::FETCH_ASSOC);
            
            if($row) {
                return (int)$row['referral_count'];
            }
            return false;
        } catch(PDOException $e) {
            // Log error if needed
            return false;
        }
    }
    public function getAllUsersWithReferralCount() {
        $query = "SELECT 
                    u.*, 
                    COUNT(r.id) as referral_count 
                FROM 
                    users u 
                LEFT JOIN 
                    users r ON r.referred_by = u.promo_code 
                GROUP BY 
                    u.id";
        
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        
        return $stmt;
    }

    public function updateUserStatus($id, $active) {
        $query = "UPDATE users SET active = :active WHERE id = :id";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':active', $active);
        $stmt->bindParam(':id', $id);
        
        return $stmt->execute();
    }

    public function checkEmailExists($email) {
        $query = "SELECT id FROM users WHERE email = :email LIMIT 1";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':email', $email);
        $stmt->execute();
        
        if($stmt->rowCount() > 0) {
            return true;
        }
        return false;
    }

    public function getReferralsByPromoCode($promo_code) {
            $query = "SELECT * FROM users WHERE referred_by = :promo_code ORDER BY created_at DESC";
            
            $stmt = $this->conn->prepare($query);
            $stmt->bindParam(':promo_code', $promo_code);
            $stmt->execute();
            
            return $stmt;
        }

    public function saveAccountDetails() {

            $query = "INSERT INTO bank_accounts 
                    SET userId=:userId, account_holder=:accountHolder, 
                        account_number=:accountNumber, ifsc_code=:ifscCode, 
                        bank_name=:bankName, created_at=NOW()";
            
            $stmt = $this->conn->prepare($query);
            
            // Sanitize input
            $this->userId = htmlspecialchars(strip_tags($this->userId));
            $this->account_holder = htmlspecialchars(strip_tags($this->accountHolder));
            $this->account_number = htmlspecialchars(strip_tags($this->accountNumber));
            $this->ifsc_code = htmlspecialchars(strip_tags($this->ifscCode));
            $this->bank_name = htmlspecialchars(strip_tags($this->bankName));
            
            // Bind parameters
            $stmt->bindParam(":userId", $this->userId);
            $stmt->bindParam(":accountHolder", $this->accountHolder);
            $stmt->bindParam(":accountNumber", $this->accountNumber);
            $stmt->bindParam(":ifscCode", $this->ifscCode);
            $stmt->bindParam(":bankName", $this->bankName);
            
            if ($stmt->execute()) {
                $this->id = $this->conn->lastInsertId();
                return true;
            }
            
            return false;
        }
        public function accountExists($userId) {
            $query = "SELECT id FROM bank_accounts WHERE userId = :userId LIMIT 1";
            $stmt = $this->conn->prepare($query);
            $stmt->bindParam(":userId", $userId);
            $stmt->execute();
            
            return $stmt->rowCount() > 0;
        }
        // Get account details by ID
        public function getAccountDetails($userId) {
            $query = "SELECT * FROM bank_accounts WHERE userId = :userId LIMIT 1";
            $stmt = $this->conn->prepare($query);
            $stmt->bindParam(":userId", $userId);
            $stmt->execute();
            
            if ($stmt->rowCount() > 0) {
                $row = $stmt->fetch(PDO::FETCH_ASSOC);
               return json_encode([
                    "id"            => $row['id'],
                    "userId"        => $row['userId'],
                    "accountHolder" => $row['account_holder'],
                    "accountNumber" => $row['account_number'],
                    "ifscCode"      => $row['ifsc_code'],
                    "bankName"      => $row['bank_name'],
                    "createdAt"     => $row['created_at']
                ]);
            }
            
            return null;
        }

    public function createTransaction() {
        $query = "INSERT INTO transactions 
                 SET transaction_id = :transaction_id, 
                     status = :status, 
                     user_name = :user_name, 
                     amount = :amount, 
                     date = :date, 
                     user_id = :user_id";

        $stmt = $this->conn->prepare($query);

        // Sanitize input
        $this->transaction_id = htmlspecialchars(strip_tags($this->transaction_id));
        $this->status = htmlspecialchars(strip_tags($this->status));
        $this->user_name = htmlspecialchars(strip_tags($this->user_name));
        $this->user_id = htmlspecialchars(strip_tags($this->user_id));
        $this->user_type = htmlspecialchars(strip_tags($this->user_type));
        $this->referred_by = htmlspecialchars(strip_tags($this->referred_by));
        $this->commission = htmlspecialchars(strip_tags($this->commission));
        $this->amount = htmlspecialchars(strip_tags($this->amount));
        $this->date = htmlspecialchars(strip_tags($this->date));

        // Bind values
        $stmt->bindParam(":transaction_id", $this->transaction_id);
        $stmt->bindParam(":status", $this->status);
        $stmt->bindParam(":user_name", $this->user_name);
        $stmt->bindParam(":user_id", $this->user_id);
        $stmt->bindParam(":date", $this->date);
        $stmt->bindParam(":amount", $this->amount);

        try {
            if ($stmt->execute()) {
                $this->addCommissionRecord($this->user_name, $this->commission);
                $this->id = $this->conn->lastInsertId();
                $promo_code =  $this->updateReferCode($this->user_id, $this->user_type, $this->referred_by);
                return $promo_code;
            }
        } catch (PDOException $e) {
            // Handle specific error codes
            if ($e->getCode() == '23000') { // Integrity constraint violation
                if (strpos($e->getMessage(), 'transaction_id') !== false) {
                    throw new Exception("Transaction ID already exists");
                }
            }
            throw $e;
        }
        return false;
    }

    private function updateReferCode($user_id, $user_type, $referred_by) {
    try {

        $characters = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        $promo_code = ($user_type == 'OC') ? 'OC' : '';
        
        for ($i = 0; $i < 8; $i++) {
            $promo_code .= $characters[rand(0, strlen($characters) - 1)];
        }

        // $query = "UPDATE users 
        //           SET promo_code = :promo_code,
        //           referred_by = :referred_by
        //           WHERE id = :id";

        $query = "UPDATE users SET promo_code = :promo_code";
        if ($user_type != ' ') {
            $query .= ", referred_by = :referred_by";
        }
        $query .= " WHERE id = :id";

        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":promo_code", $promo_code);
        if ($user_type != ' ') {
            $stmt->bindParam(':referred_by', $referred_by);
        }
        $stmt->bindParam(":referred_by", $referred_by);
        $stmt->bindParam(":id", $user_id);
        $stmt->execute();

        // You can return true/false if needed
        return $promo_code;
    } catch (PDOException $e) {
        error_log("Error updating promo code: " . $e->getMessage());
        return false;
    }
}

     public function getTransactions() {
        $query = "SELECT id, transaction_id, amount, status, user_name, user_id, date 
                  FROM transactions 
                  ORDER BY id DESC";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt;
    }

    public function getCommissions() {
        $query = "SELECT id, user_id, user_name, referName, date, commission, settlement 
                FROM commissions 
                ORDER BY id DESC";
                // ORDER BY date DESC";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt;
    }

     // Update password by email
    public function updatePwd() {
        // Check if email exists first
        $query = "SELECT id FROM users WHERE email = :email LIMIT 1";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":email", $this->email);
        $stmt->execute();

        if ($stmt->rowCount() == 0) {
            return false; // Email not found
        }

        // Email exists, proceed with password update
        $query = "UPDATE users
                  SET password = :password, updated_at = NOW() 
                  WHERE email = :email";

        $stmt = $this->conn->prepare($query);
        
        // Hash the password before saving
        $hashed_password = password_hash($this->password, PASSWORD_DEFAULT);
        
        $stmt->bindParam(":email", $this->email);
        $stmt->bindParam(":password", $hashed_password);

        if ($stmt->execute()) {
            return true;
        }

        return false;
    }


}
?>