-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Nov 21, 2025 at 10:05 AM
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
-- Database: `indiastudent`
--

-- --------------------------------------------------------

--
-- Table structure for table `bank_accounts`
--

CREATE TABLE `bank_accounts` (
  `id` int(11) NOT NULL,
  `userId` int(11) NOT NULL,
  `account_holder` varchar(100) NOT NULL,
  `account_number` varchar(30) NOT NULL,
  `ifsc_code` varchar(20) NOT NULL,
  `bank_name` varchar(100) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `commissions`
--

CREATE TABLE `commissions` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `user_name` varchar(100) NOT NULL,
  `referName` varchar(100) DEFAULT NULL,
  `date` date NOT NULL,
  `commission` decimal(10,2) NOT NULL,
  `settlement` enum('pending','done') DEFAULT 'pending'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `commissions`
--

INSERT INTO `commissions` (`id`, `user_id`, `user_name`, `referName`, `date`, `commission`, `settlement`) VALUES
(49, 180, 'India Student', 'Naresh 3434', '2025-11-21', 5000.00, 'pending'),
(50, 180, 'India Student', 'Naresh 3434', '2025-11-21', 6000.00, 'pending'),
(51, 180, 'India Student', 'Naresh Muthyala', '2025-11-21', 5000.00, 'pending');

-- --------------------------------------------------------

--
-- Table structure for table `transactions`
--

CREATE TABLE `transactions` (
  `id` int(11) NOT NULL,
  `transaction_id` varchar(100) NOT NULL,
  `amount` varchar(99) NOT NULL,
  `status` enum('pending','success','failed') NOT NULL,
  `user_name` varchar(100) NOT NULL,
  `user_id` int(11) NOT NULL,
  `date` varchar(99) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `transactions`
--

INSERT INTO `transactions` (`id`, `transaction_id`, `amount`, `status`, `user_name`, `user_id`, `date`) VALUES
(133, 'razorpay_payment_id:any', '21999', 'success', 'India Student', 180, 'Fri Nov 21 2025 13:01:18 GMT+0530 (India Standard Time)'),
(134, 'razorpay_payment_id:any', '9999', 'success', 'john doe', 181, 'Fri Nov 21 2025 13:03:34 GMT+0530 (India Standard Time)'),
(135, 'razorpay_payment_id:any', '12000', 'success', 'john doe', 181, 'Fri Nov 21 2025 13:04:22 GMT+0530 (India Standard Time)'),
(136, 'razorpay_payment_id:any', '9999', 'success', 'Naresh 3434', 182, 'Fri Nov 21 2025 13:16:29 GMT+0530 (India Standard Time)'),
(137, 'razorpay_payment_id:any', '12000', 'success', 'Naresh 3434', 182, 'Fri Nov 21 2025 13:24:18 GMT+0530 (India Standard Time)'),
(138, 'razorpay_payment_id:any', '9999', 'success', 'Naresh Muthyala', 183, 'Fri Nov 21 2025 14:32:45 GMT+0530 (India Standard Time)');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `username` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `phone` varchar(12) NOT NULL,
  `password` varchar(255) NOT NULL,
  `promo_code` varchar(20) NOT NULL,
  `referred_by` varchar(20) DEFAULT NULL,
  `created_at` varchar(99) DEFAULT NULL,
  `updated_at` varchar(99) DEFAULT NULL,
  `trns_id` varchar(99) NOT NULL,
  `upi_type` varchar(99) NOT NULL,
  `active` int(99) NOT NULL,
  `hasRefferrer` tinyint(1) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `email`, `phone`, `password`, `promo_code`, `referred_by`, `created_at`, `updated_at`, `trns_id`, `upi_type`, `active`, `hasRefferrer`) VALUES
(180, 'India Student', 'india@example.com', '9553196591', '$2y$10$dBW5.jK3TNpvZHggEoW4/uz5cu.rbB/IK0SQWd1Cs8k96zxDqQhN2', 'ABCD1234', '', 'Fri Nov 21 2025 13:01:15 GMT+0530 (India Standard Time)', NULL, '', '', 0, NULL),
(181, 'john doe', 'john.doe@example.com', '9553196591', '$2y$10$.X88DINxwg3mUaFkuSG/qOzC81QsEcAOtVFbVqrQAwWhL3U1I4stK', 'ECA1K4LV', '', 'Fri Nov 21 2025 13:03:21 GMT+0530 (India Standard Time)', NULL, '', '', 0, NULL),
(182, 'Naresh 3434', 'nar3434@example.com', '9553196591', '$2y$10$H5FP1UkAu1GtJJrtb5XckeAH9ccQ6JMKQBv1LIRSrMjGP7bDoy2u2', '7EW379GP', 'ABCD1234', 'Fri Nov 21 2025 13:16:20 GMT+0530 (India Standard Time)', NULL, '', '', 1, NULL),
(183, 'Naresh Muthyala', '1john.doe@example.com', '9553196591', '$2y$10$4gBT2ZhgH5JohAkee8p8ouORi/GctOIsZJEOkiC12Z23Lggjsq.Vu', 'OCGBUG9430', 'ABCD1234', 'Fri Nov 21 2025 13:48:14 GMT+0530 (India Standard Time)', NULL, '', '', 0, NULL);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `bank_accounts`
--
ALTER TABLE `bank_accounts`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `commissions`
--
ALTER TABLE `commissions`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `transactions`
--
ALTER TABLE `transactions`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `bank_accounts`
--
ALTER TABLE `bank_accounts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `commissions`
--
ALTER TABLE `commissions`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=52;

--
-- AUTO_INCREMENT for table `transactions`
--
ALTER TABLE `transactions`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=139;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=184;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
