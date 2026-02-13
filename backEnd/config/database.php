<?php
class Database {
    private $host = "localhost";
    private $db_name = "indiastudent";
    private $username = "root";
    private $password = "";
    public $conn;

    public function getConnection() {
        $this->conn = null;
        try {
            $this->conn = new PDO(
                "mysql:host=" . $this->host . ";dbname=" . $this->db_name, 
                $this->username, 
                $this->password
            );
            $this->conn->exec("set names utf8");
        } catch(PDOException $exception) {
            echo "Connection error: " . $exception->getMessage();
        }
        return $this->conn;
    }
}
/*
 require_once 'db_config.php';
class Database {
    private $host = "localhost";
    private $db_name = "u257304074_indastudent";
    private $username = "u257304074_indastudent";
    private $password = "Indiastudent@108";
    public $conn;
   
    public function getConnection() {
        $this->conn = null;
        try {
            $this->conn = new PDO(
                "mysql:host=" . $this->host . ";dbname=" . $this->db_name, 
                $this->username, 
                $this->password
            );
            $this->conn->exec("set names utf8");
        } catch(PDOException $exception) {
            echo "Connection error: " . $exception->getMessage();
        }
       
        return $this->conn;
    }
   
}
*/
?>