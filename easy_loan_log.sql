-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Sep 19, 2025 at 06:57 AM
-- Server version: 8.0.30
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `easy_loan_log`
--
CREATE DATABASE IF NOT EXISTS `easy_loan_log` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE `easy_loan_log`;

-- --------------------------------------------------------

--
-- Table structure for table `debtor`
--

CREATE TABLE `debtor` (
  `id` int NOT NULL,
  `name` varchar(255) NOT NULL,
  `phone` varchar(50) DEFAULT NULL,
  `address` text,
  `email` varchar(255) DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `debtor`
--

INSERT INTO `debtor` (`id`, `name`, `phone`, `address`, `email`, `created_at`, `updated_at`) VALUES
(1, 'นุชนาฏ ชาติวงษ์', '0989896898', 'กกก', 'chokzass2007@gmail.com', '2025-09-18 10:38:30', '2025-09-18 10:38:30'),
(2, 'นุชนาฏ ชาติวงษ์', '0989896898', 'ดด', 'chokzass2007@gmail.com', '2025-09-18 10:40:07', '2025-09-18 10:40:07'),
(11, 'VS Code Numchok', '0989896898', 'กหฟดห', 'chokzass2007@gmail.com', '2025-09-18 14:21:54', '2025-09-18 14:21:54'),
(14, 'VS Code Numchok', '0989896898', '151/57', 'chokzass2007@gmail.com', '2025-09-19 10:52:40', '2025-09-19 10:52:40'),
(15, 'VS Code Numchok', '0989896898', '151/57', 'chokzass2007@gmail.com', '2025-09-19 10:53:36', '2025-09-19 10:53:36'),
(16, 'VS Code Numchok', '0989896898', '151/57', 'chokzass2007@gmail.com', '2025-09-19 10:54:13', '2025-09-19 10:54:13'),
(17, 'VS Code Numchok', '0989896898', '151/57', 'chokzass2007@gmail.com', '2025-09-19 10:54:51', '2025-09-19 10:54:51'),
(18, 'VS Code Numchok', '0989896898', '151/57', 'chokzass2007@gmail.com', '2025-09-19 10:55:15', '2025-09-19 10:55:15'),
(19, 'VS Code Numchok', '0989896898', '151/57', 'chokzass2007@gmail.com', '2025-09-19 10:55:25', '2025-09-19 10:55:25'),
(20, 'VS Code Numchok', '0989896898', '151/57', 'chokzass2007@gmail.com', '2025-09-19 10:57:09', '2025-09-19 10:57:09'),
(21, 'VS Code Numchok', '0989896898', '151/57', 'chokzass2007@gmail.com', '2025-09-19 10:59:29', '2025-09-19 10:59:29'),
(22, 'VS Code Numchok', '0989896898', '151/57', 'chokzass2007@gmail.com', '2025-09-19 11:06:10', '2025-09-19 11:06:10'),
(23, 'VS Code Numchok', '0989896898', '151/57', 'chokzass2007@gmail.com', '2025-09-19 11:07:07', '2025-09-19 11:07:07'),
(24, 'VS Code Numchok', '0989896898', '151/57', 'chokzass2007@gmail.com', '2025-09-19 11:07:39', '2025-09-19 11:07:39'),
(25, 'VS Code Numchok', '0989896898', '151/57', 'chokzass2007@gmail.com', '2025-09-19 11:19:23', '2025-09-19 11:19:23'),
(26, 'VS Code Numchok', '0989896898', '151/57', 'chokzass2007@gmail.com', '2025-09-19 11:32:51', '2025-09-19 11:32:51'),
(27, 'นำโชค จันทะดวง', '0989896898', '', 'chokzass2007@gmail.com', '2025-09-19 11:42:45', '2025-09-19 11:42:45');

-- --------------------------------------------------------

--
-- Table structure for table `loan`
--

CREATE TABLE `loan` (
  `id` int NOT NULL,
  `debtor_id` int NOT NULL,
  `amount` decimal(15,2) NOT NULL,
  `interest_rate` decimal(5,2) DEFAULT NULL,
  `start_date` date DEFAULT NULL,
  `due_date` date DEFAULT NULL,
  `status` enum('pending','active','closed','overdue') DEFAULT 'pending',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `loan`
--

INSERT INTO `loan` (`id`, `debtor_id`, `amount`, `interest_rate`, `start_date`, `due_date`, `status`, `created_at`, `updated_at`) VALUES
(3, 1, '1500.00', '3.00', '2025-09-18', '2025-10-03', 'active', '2025-09-18 14:20:01', '2025-09-18 14:20:01'),
(4, 11, '7200.00', '3.00', '2025-09-18', '2025-09-18', 'active', '2025-09-18 14:21:54', '2025-09-18 14:21:54'),
(5, 26, '500.00', '3.00', '2025-09-19', '2025-09-18', 'active', '2025-09-19 11:32:51', '2025-09-19 11:32:51'),
(6, 26, '2500.00', '3.00', '2025-09-19', '2025-10-19', 'active', '2025-09-19 11:33:40', '2025-09-19 11:33:40'),
(7, 26, '300.00', '3.00', '2025-09-19', '2025-10-19', 'active', '2025-09-19 11:38:39', '2025-09-19 11:38:39'),
(8, 26, '450.00', '3.00', '2025-09-19', '2025-10-19', 'active', '2025-09-19 11:41:47', '2025-09-19 11:41:47'),
(9, 27, '300.00', '3.00', '2025-09-19', '2025-10-19', 'active', '2025-09-19 11:42:45', '2025-09-19 11:42:45');

-- --------------------------------------------------------

--
-- Table structure for table `payment`
--

CREATE TABLE `payment` (
  `id` int NOT NULL,
  `loan_id` int NOT NULL,
  `pay_date` date NOT NULL,
  `amount` decimal(15,2) NOT NULL,
  `note` text,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `user`
--

CREATE TABLE `user` (
  `id` int NOT NULL,
  `username` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('admin','staff') DEFAULT 'staff',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `debtor`
--
ALTER TABLE `debtor`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `loan`
--
ALTER TABLE `loan`
  ADD PRIMARY KEY (`id`),
  ADD KEY `debtor_id` (`debtor_id`);

--
-- Indexes for table `payment`
--
ALTER TABLE `payment`
  ADD PRIMARY KEY (`id`),
  ADD KEY `loan_id` (`loan_id`);

--
-- Indexes for table `user`
--
ALTER TABLE `user`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `debtor`
--
ALTER TABLE `debtor`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=28;

--
-- AUTO_INCREMENT for table `loan`
--
ALTER TABLE `loan`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `payment`
--
ALTER TABLE `payment`
  MODIFY `id` int NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `user`
--
ALTER TABLE `user`
  MODIFY `id` int NOT NULL AUTO_INCREMENT;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `loan`
--
ALTER TABLE `loan`
  ADD CONSTRAINT `loan_ibfk_1` FOREIGN KEY (`debtor_id`) REFERENCES `debtor` (`id`);

--
-- Constraints for table `payment`
--
ALTER TABLE `payment`
  ADD CONSTRAINT `payment_ibfk_1` FOREIGN KEY (`loan_id`) REFERENCES `loan` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
