CREATE DATABASE AGGRETSUKO;
USE AGGRETSUKO;

CREATE TABLE Perfil (
Id_usuario INT PRIMARY KEY AUTO_INCREMENT,
nombre VARCHAR (100) NOT NULL UNIQUE, 
correo VARCHAR (100) NOT NULL UNIQUE,
contraseña VARCHAR (100) NOT NULL,
ingreso datetime 
);

CREATE INDEX idx_nombre_ingreso ON Perfil(nombre, ingreso);

SELECT * FROM Perfil;


