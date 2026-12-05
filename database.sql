CREATE DATABASE IF NOT EXISTS `parcial_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE `parcial_db`;

DROP TABLE IF EXISTS `users`;
DROP TABLE IF EXISTS `roles`;
DROP TABLE IF EXISTS `status`;

CREATE TABLE `roles` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(50) NOT NULL UNIQUE,
  `description` VARCHAR(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `status` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(50) NOT NULL UNIQUE,
  `description` VARCHAR(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `username` VARCHAR(50) NOT NULL UNIQUE,
  `email` VARCHAR(100) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `role_id` INT NOT NULL,
  `status_id` INT NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`role_id`) REFERENCES `roles`(`id`),
  FOREIGN KEY (`status_id`) REFERENCES `status`(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `roles` (`id`, `name`, `description`) VALUES
  (1, 'admin', 'Administrador'),
  (2, 'user', 'Usuario normal');

INSERT INTO `status` (`id`, `name`, `description`) VALUES
  (1, 'active', 'Usuario activo'),
  (2, 'inactive', 'Usuario inactivo');

-- Clave admin: admin123 | Clave usuario: user123
INSERT INTO `users` (`id`, `username`, `email`, `password`, `role_id`, `status_id`) VALUES
  (1, 'admin', 'admin@correo.com', '$2a$10$fvOTYIG7W2GwgEcQrET4ZOS8tsNFJdA1.3zUHxsSv7K.OAKccP0ji', 1, 1),
  (2, 'usuario', 'user@correo.com', '$2a$10$m/8KnLqtdLOlE5cgkj65euh9S9usefRkENWsr4/9hG4kMxUsBtOxa', 2, 1);
