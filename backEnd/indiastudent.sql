-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Sep 10, 2025 at 12:53 PM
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

--
-- Dumping data for table `bank_accounts`
--

INSERT INTO `bank_accounts` (`id`, `userId`, `account_holder`, `account_number`, `ifsc_code`, `bank_name`, `created_at`) VALUES
(1, 1, 'd', 'd', 'd', 'd', '2025-09-08 14:01:35'),
(2, 1, 'd', 'd', 'd', 'd', '2025-09-09 03:19:16'),
(3, 1, 'd', 'd', 'd', 'd', '2025-09-09 03:19:24');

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
(1, 2, 'jane_smith', 'Naresh Muthyala', '2025-09-09', 100.00, 'pending'),
(2, 2, 'jane_smith', 'Naresh Muthyala', '2025-09-09', 100.00, 'pending'),
(3, 2, 'jane_smith', 'Naresh Muthyala', '2025-09-09', 100.00, 'pending'),
(4, 2, 'jane_smith', 'Naresh Muthyala', '2025-09-10', 100.00, 'pending'),
(5, 2, 'jane_smith', 'Naresh Muthyala', '2025-09-10', 100.00, 'pending'),
(6, 2, 'jane_smith', 'Naresh Muthyala', '2025-09-10', 100.00, 'pending'),
(7, 2, 'jane_smith', 'Naresh Muthyala', '2025-09-10', 100.00, 'pending'),
(8, 2, 'jane_smith', 'Naresh Muthyala', '2025-09-10', 100.00, 'pending'),
(9, 2, 'jane_smith', 'Naresh Muthyala', '2025-09-10', 100.00, 'pending'),
(10, 2, 'jane_smith', 'Naresh Muthyala', '2025-09-10', 100.00, 'pending');

-- --------------------------------------------------------

--
-- Table structure for table `transactions`
--

CREATE TABLE `transactions` (
  `id` int(11) NOT NULL,
  `transaction_id` varchar(100) NOT NULL,
  `status` enum('pending','success','failed') NOT NULL,
  `user_name` varchar(100) NOT NULL,
  `user_id` int(11) NOT NULL,
  `date` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `transactions`
--

INSERT INTO `transactions` (`id`, `transaction_id`, `status`, `user_name`, `user_id`, `date`) VALUES
(1, '654fdsgfg', 'success', 'Naresh Muthyala', 0, '2025-09-10 16:09:52'),
(2, 'pay_RFrxLKBSJCVbhs', 'success', 'Naresh Muthyala', 0, '2025-09-10 16:11:08');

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
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `trns_id` varchar(99) NOT NULL,
  `upi_type` varchar(99) NOT NULL,
  `active` int(99) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `email`, `phone`, `password`, `promo_code`, `referred_by`, `created_at`, `updated_at`, `trns_id`, `upi_type`, `active`) VALUES
(1, 'john_doe', 'john.doe@example.com', '0', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '12345678', NULL, '2025-07-27 21:01:53', '2025-09-06 08:36:36', '', '', 1),
(2, 'jane_smith', 'jane.smith@example.com', '0', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'JANESM22', 'JOHNDOE1', '2025-07-27 21:01:53', '2025-08-11 18:05:10', '', '', 1),
(14, 'adfasd', 'sadfa@fdgdfsg.asdf', '0', '$2y$10$LLdWQ2s4bgc8owFTjQBxoO1Xn976.4yNN4Ouu2SQqN0D3WwTjpyWi', 'T8AMR5OO', '12345678', '2025-08-11 16:09:13', '2025-08-11 19:48:32', '', '', 0),
(16, 'sadfasdfasdf', 'musdfhyala19@gmail.com', '0', '$2y$10$kEgC3b/ADUQ6t3NEmtgM5.qaINfU6psvZdQeoJLRUBP8KKsPmjudS', 'YTHYTDHO', '12345678', '2025-08-11 16:15:53', '2025-08-11 19:48:37', '', '', 0),
(17, 'fdsg54645', 'muthysdfd43ala19@gmail.com', '0', '$2y$10$urcUBCqbYdKPp6xIDt/4wObEekmZpGp.d2qBIcgWXcfwbg/EX7jBm', 'SV2H2NAJ', '12345678', '2025-08-11 16:22:24', '2025-08-11 19:48:41', '', '', 0),
(21, 'naresh', 'muthyala19@gmail.com', '0', '$2y$10$avxP42wUBHbzddeKLsMKbO50/zM0P.2iM1uKpUrfmQeMe8lXhpUZy', 'KK6RP4ZI', '12345678', '2025-08-11 17:04:36', '2025-08-11 19:48:27', '', '', 0),
(22, 'ddddddddddd', 'm444444uthyala19@gmail.com', '0', '$2y$10$BmtSfhaacyGL69TStpQVrOe7vDh31Kjzhgv.1Zdh4/upuBnmzjeqK', 'IKXZR0QV', 'JANESM22', '2025-08-11 17:07:12', '2025-08-11 17:07:12', '', '', 0),
(23, 'sadfasdfds', 'muthddddyala19@gmail.com', '0', '$2y$10$E0pQSWILflHERWKZrKGjuOHDnHzjjhUilkrV7KMeoP.WEfAlkH4HW', 'PCIAL0QE', '', '2025-08-11 17:09:13', '2025-08-11 17:09:13', '', '', 0),
(25, 'oooooo', 'moooooooouthyala19@gmail.com', '0', '$2y$10$kjJrcl/u/bje9.NtwS0deur5GyQIM8/v0TRcrP/f5UjFtDAbndT4O', 'LBVL8KXG', 'JANESM22', '2025-08-11 17:41:26', '2025-08-11 19:53:08', 'tns34934034', 'phonepe', 0),
(27, 'DDDDDD', 'muDDDthyala19@gmail.com', '0', '$2y$10$/gKO4vDTL4Qx2eTKnwZ8U.y6J5v1s3hGOQsMVXXjY2WxVYHKesn/u', 'ZTKG229V', 'JANESM22', '2025-08-11 20:18:39', '2025-08-11 20:18:53', 'sadfsf3534534', 'gpay', 1),
(28, 'NNNNNNN', '1muthyala19@gmail.com', '0', '$2y$10$iE.WlXaRxdp4SfP5w4/EuuPJpbuLqk4EiPYwSBH6w/RbFO1/drhnW', 'HHPD8MYA', '', '2025-08-11 20:20:25', '2025-08-11 20:25:31', '546456ttttttt', 'amazonpay', 1),
(29, 'Naresh Muthyala', 'john.doe@example.com', '0', '$2y$10$LTzePIvHPKD9rWFmOPplcO9y8cdo9gPJx2OPkm6PKWGWjRBIfd6ka', 'B6T778H1', 'JANESM22', '2025-08-23 09:31:04', '2025-09-06 07:48:47', 'kjhk', 'gpay', 0),
(30, 'sdfsadf', 'test@test.com', '0', '$2y$10$Uvy3yt4C8KKdf1CHVBlkbOtwdwwwLcjqtI0jD8VVfqO1Pm6acVbj.', '1HTHUV3Q', 'JANESM22', '2025-09-01 01:20:18', '2025-09-06 07:48:47', 'sdf', 'gpay', 0),
(31, 'sdfaf', 'jodsfhn.doe@example.com', '0', '$2y$10$1z.p63hQWCwHWuV.3da.Gu0jUaGVbP35/2B7nOvhCnBGGFPeCw5em', 'DL4VBXWN', 'JANESM22', '2025-09-01 01:24:54', '2025-09-06 07:48:47', 'sdf', 'gpay', 0),
(32, 'asdf', 'john.doe@example.com', '0', '$2y$10$c8yzKa60ntJDZJto4U6hve.9bl4/zdWNkSjob6izT0EorjhFSkTGi', 'F1JVDI7Q', 'JANESM22', '2025-09-02 06:24:34', '2025-09-06 07:48:47', '', '', 0),
(33, 'Naresh Muthyala', 'john.doe@example.com', '0', '$2y$10$SHWMTg2auGNMBQxoeEDTX.NCbwr7PkKE481hzMlnMrykjNGui.QEm', 'RWQELV81', 'JANESM22', '2025-09-02 12:08:09', '2025-09-06 07:48:47', '', '', 0),
(34, 'Naresh Muthyala', 'john.doe@example.com', '0', '$2y$10$1KnhBhfY/SDaYcZjDNbvCeAbTGAG4o5mIpIbrwWiyUkDLjOy0xXYa', '26V7U4FA', 'JANESM22', '2025-09-02 12:15:02', '2025-09-06 07:48:47', '', '', 0),
(35, 'Naresh Muthyala1', '123_sdfsd@example.com', '0', '$2y$10$y//S3g1TyXMP26PyWkc.ue7qLomhyY1E6v971He43hJiCBeKb6Bw.', '2R5RBVJJ', 'JANESM22', '2025-09-02 19:45:35', '2025-09-06 07:48:47', '', '', 0),
(36, 'Naresh Muthyala', '1john.doe@example.com', '0', '$2y$10$BCLMCS.vNV3zwXbkjdOyXu4/XCaANYJvXI8stph8NTRlq9l1NULfa', 'JDB18DA2', 'JANESM22', '2025-09-03 12:34:36', '2025-09-06 07:48:47', '', '', 0),
(37, 'Naresh Muthyala', '2ohn.doe@example.com', '0', '$2y$10$EJCkXrZkt6A/ncRFO.8ZieMv4WU/htfo6PN3.49MRgEWDumN1C9lq', 'XFO5G9V7', 'JANESM22', '2025-09-03 12:37:52', '2025-09-06 07:48:47', '', '', 0),
(38, 'Naresh Muthyala', '2ohn.doe@example.com', '0', '$2y$10$MncezI4KRTyZNPtHKbzc8e9MRDx5.r9a4mSpth5vH/6oHlmAt/AlC', '6X6OTU7H', 'JANESM22', '2025-09-03 12:40:18', '2025-09-06 07:48:47', '', '', 0),
(39, 'Naresh Muthyala', '24john.doe@example.com', '0', '$2y$10$.fNurGdxFGqIsjozjZ2uzOEO2iJCxm4jsbJtAbv42I02nI3Vkle8m', 'ZJ2YKSKC', 'JANESM22', '2025-09-03 12:42:03', '2025-09-06 07:48:47', '', '', 0),
(40, 'sdf', 'jodhn.doe@example.com', '0', '$2y$10$f/gCsDzOQ06fWzk1EwEos.NqARz5s1U5JsnrmRXvBLWVpCPNMkdnC', 'MK1LF540', 'JANESM22', '2025-09-03 12:45:23', '2025-09-06 07:48:47', '', '', 0),
(41, 'sdf', 'jodhn.doe@example.com', '0', '$2y$10$iRLknEjR9oWIfpOB7kKwr.myTWif9DPBMYtNws2uZUVptOMq2HA8C', 'OHDFO5OH', 'JANESM22', '2025-09-03 12:46:34', '2025-09-06 07:48:47', '', '', 0),
(42, 'Naresh Muthyala', 'johdn.doe@example.com', '0', '$2y$10$dEmvENKnTRAG9jANTJ02geNWoJ1i53Otcq0WGSbeMuzoxSnKqaubK', 'TP16XYL5', 'JANESM22', '2025-09-03 12:53:38', '2025-09-06 07:48:47', '', '', 0),
(43, 'Naresh Muthyala', 'johbn.doe@example.com', '0', '$2y$10$4/AY5FqkPKg3Oif2nUId0OHNDHOLVxgtV4NfNSHnodvDhsoowfdxa', 'PQOA809L', 'JANESM22', '2025-09-03 12:56:26', '2025-09-06 07:48:47', '', '', 0),
(44, 'Naresh Muthyala', 'johbn.doe@example.com', '0', '$2y$10$LJYhJqztgwl0FgdML9Wn7O8cB4SK//PLJt95ImfFSqYtylZrunBJG', 'K1WBYNBQ', 'JANESM22', '2025-09-03 12:57:31', '2025-09-06 07:48:47', '', '', 0),
(45, 'Naresh Muthyala', 'johbn.doe@example.com', '0', '$2y$10$Qw0gF8em/eQCQa4h9qDB3utvQnTCRYRbn12xgbbYCxb93n3y1lBky', '49U39RA6', 'JANESM22', '2025-09-03 12:57:41', '2025-09-06 07:48:47', '', '', 0),
(46, 'Naresh Muthyala', 'johbn.doe@example.com', '0', '$2y$10$5GPAHnZon.Q.YlSkeSkpUOKb0k2OoRDIu83QsFlc3s135cdF.JlKq', 'QPOGLWSV', 'JANESM22', '2025-09-03 13:42:45', '2025-09-06 07:48:47', '', '', 0),
(47, 'sadf', 'dfjohn.doe@example.com', '0', '$2y$10$/IpILsUUMPuz9UBnjqhoueplCdHwbt4NDisxJ0T5xUVUPU2GvEnVq', 'VT85836S', 'JANESM22', '2025-09-04 05:27:47', '2025-09-06 07:48:47', '', '', 0),
(48, 'Naresh Muthyala', 'jottthn.doe@example.com', '0', '$2y$10$XZSFLedul6utnnwjOJ35EeRHSmzAxUHq0g9lGFB1umjiVZAeEyOLS', 'CHURABZU', 'JANESM22', '2025-09-04 05:40:06', '2025-09-06 07:48:47', '', '', 0),
(49, 'Naresh Muthyala', 'joh4444n.doe@example.com', '0', '$2y$10$QiYp.vvOldETJ47mxGYYB.a273CJ6wTHRWkmsjFlKGsp/BzK7u8BS', 'R6ZAVDAB', 'JANESM22', '2025-09-04 05:45:23', '2025-09-06 07:48:47', '', '', 0),
(50, 'Naresh Muthyala', 'joh4444n.doe@example.com', '0', '$2y$10$DSdpAvjRZrulKwLwEt3Y8.M15jJo3orKtZQT6wFSc69mUj0eFLKxO', 'FN5BRYI4', 'JANESM22', '2025-09-04 05:45:45', '2025-09-06 07:48:47', '', '', 0),
(51, 'Naresh Muthyala', 'joh4444n.doe@example.com', '0', '$2y$10$oT0IfhZ7ysxXPJntz3MEYuF9C.eNdeUwpwxiZat9IIM1Aqag9eGOm', 'U1PRHZZZ', 'JANESM22', '2025-09-04 05:46:19', '2025-09-06 07:48:47', '', '', 0),
(52, 'sdfsad', 'j2ohn.doe@example.com', '0', '$2y$10$U2E8eAPRLHZ8tgZXR3WSK..mgIoCeW05dIvrgCOtkn0DHXrt/xKXG', 'ZB8RY3X7', '', '2025-09-09 04:26:39', '2025-09-09 04:26:39', '', '', 0),
(53, 'sdf', 'dd@example.com', '0', '$2y$10$2XqJF8qyzsrhgPr83NerIuoQ6MN8zUpQGbGR.1Qqv2NFHz4TvrJUm', 'FENAYXJA', 'JANESM22', '2025-09-09 05:12:05', '2025-09-09 05:12:05', '', '', 0),
(54, 'sdf', 'ss@example.com', '0', '$2y$10$F5NDYIlFVW0z9eS2S/gguu9FgwJ99TH7Qd1uBPrx7.FxiJwqkkUiS', 'V941SINN', 'JANESM22', '2025-09-09 05:15:46', '2025-09-09 05:15:46', '', '', 0),
(55, 'Naresh Muthyala', 'aa@example.com', '0', '$2y$10$Bpe9MGLp1avNgftjFAIvX.hc81oCbWNa8mVDDQaFXsDgpfDUU0EeG', 'SX6P4ZI9', 'JANESM22', '2025-09-09 05:18:40', '2025-09-09 05:18:40', '', '', 0),
(56, 'Naresh Muthyala', 'jdoe@example.com', '0', '$2y$10$kfvBjCUegVUQEGvG2omnIeLiRkyEBGSTet.Dq5IJ608TQO7dduL7K', 'FIM88JRI', 'JANESM22', '2025-09-09 05:22:28', '2025-09-09 05:22:28', '', '', 0),
(57, 'sdf', 'ff@example.com', '', '$2y$10$DTHssfTU0d888zJPLE31Le8QMioZxzOlJCUXAdjhahHJKfOcfd/.W', 'ROKC2JKR', 'JANESM22', '2025-09-09 05:24:07', '2025-09-09 05:24:07', '', '', 0),
(69, 'Naresh Muthyala', 'qq@example.com', '', '$2y$10$iH1qduhXAxR8iu6I0ANkjOJ2sRF8pze5n8lYVfuPT.OpclaqZ8wVS', '56UB1S3M', 'JANESM22', '2025-09-09 05:29:56', '2025-09-09 05:29:56', '', '', 0),
(70, 'Naresh Muthyala', 'kk@example.com', '09553196591', '$2y$10$1a5wdh/RTim.6z0AN08u1ueNb.dqJZ0Ten5BeQb6np/.gYsELr8km', 'WVG2U91Z', 'JANESM22', '2025-09-09 06:14:53', '2025-09-09 06:14:53', '', '', 0),
(71, 'Naresh Muthyala', 'eee3@example.com', '09553196591', '$2y$10$zpqRCpQN4F4feNKphkNcTeWlPHHMoCUV/sj6wrL/c6N.mAmkk7bEK', '17HU12D5', 'JANESM22', '2025-09-09 13:54:50', '2025-09-09 13:54:50', '', '', 0),
(72, 'Naresh Muthyala', 'eee3@example.com', '09553196591', '$2y$10$sAxYp0wi0Z5zYAmPZkbOY.M5suuekDVMUdngFukFqOZQC1/7KCEKS', 'DWUEJXIF', 'JANESM22', '2025-09-09 13:58:13', '2025-09-09 13:58:13', '', '', 0),
(73, 'Naresh Muthyala', 'DFDSF@example.com', '09553196591', '$2y$10$/eFoRZBkFkg2QH8suEza3eBT9BtgyhWXe088xyCn9yVNF9LD3JwLS', 'BRTZYT10', 'JANESM22', '2025-09-09 13:58:44', '2025-09-09 13:58:44', '', '', 0),
(74, 'Naresh Muthyala', 'DFDSF@example.com', '09553196591', '$2y$10$tWDlVN4sXJumT9BAJFPGW.LVG9WrZQSnOAKnvMb0zq3kODqTz6yEi', 'B9TGV50G', 'JANESM22', '2025-09-09 14:37:00', '2025-09-09 14:37:00', '', '', 0),
(75, 'Naresh Muthyala', 'DFDSF@example.com', '09553196591', '$2y$10$uYsBIKzGiUSmHIJSCYReze5HdE.rZi7vUw8d042N.ybTXFXwf2PZq', 'NK05G0OZ', 'JANESM22', '2025-09-09 14:37:20', '2025-09-09 14:37:20', '', '', 0),
(76, 'Naresh Muthyala', 'DFDSF@example.com', '09553196591', '$2y$10$6k0sIk/OYvPNlP47p/NRyOWb.oofqUQO8LYiHh4PMCW4DCiNTaTe.', 'FFV6DZ03', 'JANESM22', '2025-09-09 14:38:23', '2025-09-09 14:38:23', '', '', 0),
(77, 'Naresh Muthyala', 'DFDSF@example.com', '09553196591', '$2y$10$dyziWNVYRkKmFaadGs4A0OQ30Ym7vWyBDfcS92moryf./pJYGA3vq', '8SDIJP9T', 'JANESM22', '2025-09-09 14:38:55', '2025-09-09 14:38:55', '', '', 0),
(78, 'Naresh Muthyala', 'DFDSF@example.com', '09553196591', '$2y$10$U9KmuRVl7OdGa9LDTvM/GeImQqwkx/a/jC9GxX4.X2NQ09QBcvxKK', '87NP1AH9', 'JANESM22', '2025-09-09 14:39:25', '2025-09-09 14:39:25', '', '', 0),
(79, 'Naresh Muthyala', 'DFDSF@example.com', '09553196591', '$2y$10$t4SPmSyo2.7ArdD2ZR.CHu/P5hCTapZsgeKgTl97ERHoVePJDvzNC', 'MJ08KNUI', 'JANESM22', '2025-09-09 14:39:35', '2025-09-09 14:39:35', '', '', 0),
(80, 'Naresh Muthyala', 'DFDSF@example.com', '09553196591', '$2y$10$sPQdrAGbLonMfmMjNS6REO63nEzOYawB5bZtSTBhTpXQqjSWvNCI6', 'XG3KTLQ8', 'JANESM22', '2025-09-09 14:40:11', '2025-09-09 14:40:11', '', '', 0),
(81, 'Naresh Muthyala', 'muthddyala19@gmail.com', '09553196591', '$2y$10$8pQutWl0oIbtI1BJxKlaXOcq5PQmoVAes4qO7R1WCWLx3qwaGR5V6', 'XAICYTUN', 'JANESM22', '2025-09-09 14:41:05', '2025-09-09 14:41:05', '', '', 0),
(82, 'Naresh Muthyala', 'muthddyala19@gmail.com', '09553196591', '$2y$10$VAmWRsbpuCsT76MxzuACyOkAWe9CFrPDk8k.p6ZeYh9/1aW.a1axm', '4JG00XS3', 'JANESM22', '2025-09-09 14:43:37', '2025-09-09 14:43:37', '', '', 0),
(83, 'Naresh Muthyala', 'muthddyala19@gmail.com', '09553196591', '$2y$10$AlHcxn8EZ1FT0mpOFoyMheUCRNYE.skrVSVb5T/JFjewOMRihRxDi', '2IMA4K20', 'JANESM22', '2025-09-09 14:44:16', '2025-09-09 14:44:16', '', '', 0),
(84, 'Naresh Muthyala', 'muthddyala19@gmail.com', '09553196591', '$2y$10$Sqh8W.Sr.SCrHjaFcch5a.ZA15z31sU7u1tboRQp9fn7JRkoTdORK', 'BRYIQS9O', 'JANESM22', '2025-09-09 14:45:12', '2025-09-09 14:45:12', '', '', 0),
(85, 'Naresh Muthyala', 'muthddyala19@gmail.com', '09553196591', '$2y$10$viqds/guHiy5D338MtWyne1DaeecPHiBmXa5SntQmAW9YsO1DNHqy', 'LTP0XA0V', 'JANESM22', '2025-09-09 14:45:57', '2025-09-09 14:45:57', '', '', 0),
(86, 'Naresh Muthyala', 'muthddyala19@gmail.com', '09553196591', '$2y$10$LAkyOcypat5VFQyGuzP9xeOL3B0uMGrPAIdqbS/He5p0m.qDEVgOK', 'MTN21RPR', 'JANESM22', '2025-09-09 14:46:36', '2025-09-09 14:46:36', '', '', 0),
(87, 'Naresh Muthyala', 'muthddyala19@gmail.com', '09553196591', '$2y$10$PHxCQ4vZQ.VqddJBK4eFUOWydYD8u/oc3R5tAtYUUTbCqUtBsSKb.', 'ZG2VOB8R', 'JANESM22', '2025-09-09 14:47:03', '2025-09-09 14:47:03', '', '', 0),
(88, 'Naresh Muthyala', 'muthddyala19@gmail.com', '09553196591', '$2y$10$PPa2Xgc8qZArQO0QsuQpw.VEGwYdpyP4UlS3k3sm6xknX4UaNxD8y', '8CWOSTTM', 'JANESM22', '2025-09-09 14:47:30', '2025-09-09 14:47:30', '', '', 0),
(89, 'Naresh Muthyala', '44n.doe@example.com', '09553196591', '$2y$10$.ytaqPrnT9BUEuDIzvyHnOMGu7fLrnn6R3fVwZrTebUD.GaEwOuKC', 'CZ9BJ2UR', 'JANESM22', '2025-09-10 06:39:15', '2025-09-10 06:39:15', '', '', 0),
(90, 'Naresh Muthyala', '23dsafaf@example.com', '09553196591', '$2y$10$LJKX92rpZlApJgwp8aIkduKKl7Qk8f6exyvt56gYr.j/sTXlC20ji', '6L6O0UXX', 'JANESM22', '2025-09-10 10:20:49', '2025-09-10 10:20:49', '', '', 0),
(91, 'Naresh Muthyala', '23dsafaf@example.com', '09553196591', '$2y$10$HNTqXgAAWt/zx6Knw5Kmi.udNQintn1FwJ90f0vFSVZyz2fUIqkN6', 'SVY47O5Q', 'JANESM22', '2025-09-10 10:22:36', '2025-09-10 10:22:36', '', '', 0),
(92, 'Naresh Muthyala', '23dsafaf@example.com', '09553196591', '$2y$10$Qnof15LX6DTSrfhpiqJTE.90ZhOK5tVP6jyoJ1mVSt9laCcDxaIsi', 'QJNZYU44', 'JANESM22', '2025-09-10 10:24:09', '2025-09-10 10:24:09', '', '', 0),
(93, 'Naresh Muthyala', 'john34doe@example.com', '09553196591', '$2y$10$7WsgclFyfzv3RnytCMNRquKsVxnyVseIgDHolZPM/F5Sv763iNNKy', 'PUE9YO60', 'JANESM22', '2025-09-10 10:26:33', '2025-09-10 10:26:33', '', '', 0),
(94, 'Naresh Muthyala', 'joh555doe@example.com', '09553196591', '$2y$10$Zg2YbifkLKqwSLMr5DO85uYU2uWs71dNgBOJgBjTGGepYzc0.wEcm', 'ROT0GL2O', 'JANESM22', '2025-09-10 10:29:31', '2025-09-10 10:29:31', '', '', 0),
(95, 'Naresh Muthyala', 'jo43doe@example.com', '09553196591', '$2y$10$ukmuOpP4T.NBdWFRPLnTu.cFAt9T31qsNcdCFOvetQi0RMkTbrhjq', 'T30MZI4X', 'JANESM22', '2025-09-10 10:40:39', '2025-09-10 10:40:39', '', '', 0);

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
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `transactions`
--
ALTER TABLE `transactions`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=96;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
