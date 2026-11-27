CREATE DATABASE IF NOT EXISTS infracontrol
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

CREATE USER IF NOT EXISTS 'infracontrol'@'localhost'
IDENTIFIED BY 'InfraControl@2026';

GRANT ALL PRIVILEGES ON infracontrol.*
TO 'infracontrol'@'localhost';

FLUSH PRIVILEGES;