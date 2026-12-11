CREATE DATABASE IF NOT EXISTS `felvonulasok`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_hungarian_ci;
USE `felvonulasok`;

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

CREATE TABLE `attendants` (
  `id` int(10) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `image` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

INSERT INTO `attendants` (`id`, `name`, `image`) VALUES
(1, 'Orbán Viktor', '/images/orban-viktor.jpg'),
(2, 'dr Magyar Péter', '/images/magyar-peter.avif'),
(3, 'Csézy', '/images/csezy.jpg'),
(4, 'Deutsch Tamás', '/images/deutsch-tamas.webp'),
(5, 'Farkas Flórián', '/images/farkas-florian.jpg'),
(6, 'Gáspár Győző', '/images/gaspar-gyozo.jpg'),
(7, 'Kis Grófo', '/images/kis-grofo.jpg'),
(8, 'Dr Kulja András', '/images/kulja-andras.png'),
(9, 'Nagy Ervin', '/images/nagy-ervin.jpg'),
(10, 'Young G Béci', '/images/young-g-beci.avif'),
(11, 'Radnai Márk', '/images/radnai-mark.jpg'),
(12, 'Toroczkai László', NULL),
(13, 'Dúró Dóra', NULL),
(14, 'Apáti Bence', NULL),
(15, 'Kovács Gergő', NULL),
(16, 'Balázs Katalin', NULL),
(17, 'Varga Márton', NULL),
(18, 'Kiss Lilla', NULL),
(19, 'Fekete Péter', NULL);

CREATE TABLE `demonstrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `date` date DEFAULT NULL,
  `count` int(10) UNSIGNED DEFAULT 0,
  `image` varchar(255) DEFAULT NULL,
  `party` varchar(255) DEFAULT 'FIDESZ',
  `leader_id` int(10) UNSIGNED DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

INSERT INTO `demonstrations` (`id`, `name`, `date`, `count`, `image`, `party`, `leader_id`) VALUES
(1, 'Békemenet', '2026-03-15', 180000, '/images/bekemenet.jpeg', 'FIDESZ', 1),
(2, 'Nemzeti Menet', '2026-03-15', 800000, '/images/nemzeti-menet.jpeg', 'TISZA', 2),
(3, 'Bűnvadászok menete', '2026-03-22', 80, NULL, 'Mi Hazánk', 12),
(4, 'Kutyafelvonulás', '2026-04-05', 12, NULL, 'MKKP', 15),
(5, 'Tavaszi Civil Menet', '2026-04-18', 2400, NULL, 'Civil Szervezet', 16),
(6, 'Duna-parti Környezetvédő Séta', '2026-05-09', 350, NULL, 'Zöld Kör', 18);

CREATE TABLE `marching` (
  `attendant_id` int(10) UNSIGNED NOT NULL,
  `demonstration_id` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

INSERT INTO `marching` (`attendant_id`, `demonstration_id`) VALUES
(1, 1),
(4, 1),
(5, 1),
(6, 1),
(7, 1),
(10, 1),
(2, 2),
(3, 2),
(8, 2),
(9, 2),
(11, 2),
(12, 3),
(13, 3),
(14, 3),
(19, 3),
(15, 4),
(16, 4),
(18, 4),
(16, 5),
(17, 5),
(18, 5),
(19, 5),
(8, 6),
(18, 6),
(19, 6);

ALTER TABLE `attendants`
  ADD PRIMARY KEY (`id`);

ALTER TABLE `demonstrations`
  ADD PRIMARY KEY (`id`),
  ADD KEY `leader_id` (`leader_id`);

ALTER TABLE `marching`
  ADD PRIMARY KEY (`attendant_id`, `demonstration_id`),
  ADD KEY `attendant_id` (`attendant_id`),
  ADD KEY `demonstration_id` (`demonstration_id`);

ALTER TABLE `attendants`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

ALTER TABLE `demonstrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

ALTER TABLE `demonstrations`
  ADD CONSTRAINT `demonstrations_ibfk_1`
    FOREIGN KEY (`leader_id`) REFERENCES `attendants` (`id`)
    ON DELETE NO ACTION ON UPDATE NO ACTION;

ALTER TABLE `marching`
  ADD CONSTRAINT `marching_ibfk_1`
    FOREIGN KEY (`attendant_id`) REFERENCES `attendants` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `marching_ibfk_2`
    FOREIGN KEY (`demonstration_id`) REFERENCES `demonstrations` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE;

COMMIT;
