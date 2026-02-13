-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Aug 12, 2025 at 04:18 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `india_student`
--

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `username` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `promo_code` varchar(20) NOT NULL,
  `referred_by` varchar(20) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `trns_id` varchar(99) NOT NULL,
  `upi_type` varchar(99) NOT NULL,
  `active` int(99) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `email`, `password`, `promo_code`, `referred_by`, `created_at`, `updated_at`, `trns_id`, `upi_type`, `active`) VALUES
(1, 'john_doe', 'john.doe@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '12345678', NULL, '2025-07-28 02:31:53', '2025-08-11 23:35:06', '', '', 1),
(2, 'jane_smith', 'jane.smith@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'JANESM22', 'JOHNDOE1', '2025-07-28 02:31:53', '2025-08-11 23:35:10', '', '', 1),
(14, 'adfasd', 'sadfa@fdgdfsg.asdf', '$2y$10$LLdWQ2s4bgc8owFTjQBxoO1Xn976.4yNN4Ouu2SQqN0D3WwTjpyWi', 'T8AMR5OO', '12345678', '2025-08-11 21:39:13', '2025-08-12 01:18:32', '', '', 0),
(16, 'sadfasdfasdf', 'musdfhyala19@gmail.com', '$2y$10$kEgC3b/ADUQ6t3NEmtgM5.qaINfU6psvZdQeoJLRUBP8KKsPmjudS', 'YTHYTDHO', '12345678', '2025-08-11 21:45:53', '2025-08-12 01:18:37', '', '', 0),
(17, 'fdsg54645', 'muthysdfd43ala19@gmail.com', '$2y$10$urcUBCqbYdKPp6xIDt/4wObEekmZpGp.d2qBIcgWXcfwbg/EX7jBm', 'SV2H2NAJ', '12345678', '2025-08-11 21:52:24', '2025-08-12 01:18:41', '', '', 0),
(21, 'naresh', 'muthyala19@gmail.com', '$2y$10$avxP42wUBHbzddeKLsMKbO50/zM0P.2iM1uKpUrfmQeMe8lXhpUZy', 'KK6RP4ZI', '12345678', '2025-08-11 22:34:36', '2025-08-12 01:18:27', '', '', 0),
(22, 'ddddddddddd', 'm444444uthyala19@gmail.com', '$2y$10$BmtSfhaacyGL69TStpQVrOe7vDh31Kjzhgv.1Zdh4/upuBnmzjeqK', 'IKXZR0QV', 'JANESM22', '2025-08-11 22:37:12', '2025-08-11 22:37:12', '', '', 0),
(23, 'sadfasdfds', 'muthddddyala19@gmail.com', '$2y$10$E0pQSWILflHERWKZrKGjuOHDnHzjjhUilkrV7KMeoP.WEfAlkH4HW', 'PCIAL0QE', '', '2025-08-11 22:39:13', '2025-08-11 22:39:13', '', '', 0),
(25, 'oooooo', 'moooooooouthyala19@gmail.com', '$2y$10$kjJrcl/u/bje9.NtwS0deur5GyQIM8/v0TRcrP/f5UjFtDAbndT4O', 'LBVL8KXG', 'JANESM22', '2025-08-11 23:11:26', '2025-08-12 01:23:08', 'tns34934034', 'phonepe', 0),
(27, 'DDDDDD', 'muDDDthyala19@gmail.com', '$2y$10$/gKO4vDTL4Qx2eTKnwZ8U.y6J5v1s3hGOQsMVXXjY2WxVYHKesn/u', 'ZTKG229V', 'JANESM22', '2025-08-12 01:48:39', '2025-08-12 01:48:53', 'sadfsf3534534', 'gpay', 1),
(28, 'NNNNNNN', '1muthyala19@gmail.com', '$2y$10$iE.WlXaRxdp4SfP5w4/EuuPJpbuLqk4EiPYwSBH6w/RbFO1/drhnW', 'HHPD8MYA', '', '2025-08-12 01:50:25', '2025-08-12 01:55:31', '546456ttttttt', 'amazonpay', 1);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`),
  ADD UNIQUE KEY `email` (`email`),
  ADD UNIQUE KEY `promo_code` (`promo_code`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=29;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;


CREATE TABLE bank_accounts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    userId INT NOT NULL,
    account_holder VARCHAR(100) NOT NULL,
    account_number VARCHAR(30) NOT NULL,
    ifsc_code VARCHAR(20) NOT NULL,
    bank_name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE `users` ADD `phone` INT(12) NOT NULL AFTER `email`;


CREATE TABLE commissions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    user_name VARCHAR(100) NOT NULL,
    referName VARCHAR(100),
    date DATE NOT NULL,
    commission DECIMAL(10,2) NOT NULL,
    settlement ENUM('pending', 'done') DEFAULT 'pending'
);


CREATE TABLE transactions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    transaction_id VARCHAR(100) NOT NULL,
    status ENUM('pending', 'success', 'failed') NOT NULL,
    user_name VARCHAR(100) NOT NULL,
    user_id INT NOT NULL,
    date DATETIME DEFAULT CURRENT_TIMESTAMP
);
