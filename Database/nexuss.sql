-- Crear la base de datos
CREATE DATABASE IF NOT EXISTS nexus;

USE nexus;

-- Crear tabla de usuarios
CREATE TABLE IF NOT EXISTS Usuario (
    Id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    Nombre VARCHAR(50) NOT NULL,
    Apellido VARCHAR(50) NOT NULL,
    Email VARCHAR(100) UNIQUE NOT NULL,
    Password VARCHAR(255) NOT NULL,
    Tipo ENUM('admin', 'usuario') DEFAULT 'usuario'
);

-- Crear tabla de videojuegos
CREATE TABLE IF NOT EXISTS Videojuego (
    Id_videojuego INT AUTO_INCREMENT PRIMARY KEY,
    Nombre_videojuego VARCHAR(100) NOT NULL,
    Descripcion TEXT,
    Precio DECIMAL(10, 2) NOT NULL,
    Categoria VARCHAR(50)
);

-- Crear tabla de facturas
CREATE TABLE IF NOT EXISTS Factura (
    Id_factura INT AUTO_INCREMENT PRIMARY KEY,
    Id_usuario INT,
    Fecha_compra DATETIME DEFAULT CURRENT_TIMESTAMP,
    Total DECIMAL(10, 2),
    Estado ENUM(
        'pendiente',
        'pagada',
        'cancelada'
    ) DEFAULT 'pendiente',
    Metodo_pago VARCHAR(50),
    FOREIGN KEY (Id_usuario) REFERENCES Usuario (Id_usuario)
);

-- Crear tabla de detalles de factura
CREATE TABLE IF NOT EXISTS Detalle_factura (
    Id_detalle INT AUTO_INCREMENT PRIMARY KEY,
    Id_factura INT,
    Id_videojuego INT,
    Cantidad INT DEFAULT 1,
    Precio_unitario DECIMAL(10, 2),
    FOREIGN KEY (Id_factura) REFERENCES Factura (Id_factura),
    FOREIGN KEY (Id_videojuego) REFERENCES Videojuego (Id_videojuego)
);

-- Insertar usuarios de ejemplo
INSERT INTO
    Usuario (
        Nombre,
        Apellido,
        Email,
        Password,
        Tipo
    )
VALUES (
        'Bryan',
        'García',
        'bryan@example.com',
        'password123',
        'usuario'
    ),
    (
        'Admin',
        'Admin',
        'admin@nexus.com',
        'admin123',
        'admin'
    );

-- Insertar videojuegos de ejemplo
INSERT INTO
    Videojuego (
        Nombre_videojuego,
        Descripcion,
        Precio,
        Categoria
    )
VALUES (
        'Assassin\'s Creed Valhalla',
        'Juego de aventura en la era vikinga con gráficos impresionantes y una historia épica',
        149.99,
        'Acción'
    ),
    (
        'Far Cry 6',
        'Shooter en mundo abierto con una narrativa política envolvente',
        129.99,
        'Acción'
    ),
    (
        'Just Dance 2024',
        'Juego de baile con las canciones más populares del momento',
        89.99,
        'Música'
    ),
    (
        'Cyberpunk 2077',
        'RPG de acción en un mundo futurista distópico',
        199.99,
        'RPG'
    ),
    (
        'The Witcher 3: Wild Hunt',
        'Aventura épica en un mundo de fantasía medieval',
        79.99,
        'RPG'
    ),
    (
        'Red Dead Redemption 2',
        'Western épico con una narrativa cinematográfica',
        169.99,
        'Acción'
    ),
    (
        'Grand Theft Auto V',
        'Juego de mundo abierto con libertad total',
        139.99,
        'Acción'
    ),
    (
        'FIFA 24',
        'Simulador de fútbol con gráficos realistas',
        99.99,
        'Deportes'
    ),
    (
        'Call of Duty: Modern Warfare',
        'Shooter en primera persona con modo multijugador',
        119.99,
        'FPS'
    ),
    (
        'Minecraft',
        'Juego de construcción y supervivencia en mundo abierto',
        59.99,
        'Sandbox'
    ),
    (
        'Fortnite',
        'Battle Royale con construcción y eventos especiales',
        0.00,
        'Battle Royale'
    ),
    (
        'League of Legends',
        'MOBA estratégico con más de 150 campeones',
        0.00,
        'MOBA'
    ),
    (
        'Assassin\'s Creed Odyssey',
        'Embárcate en una odisea para forjar tu camino y convertirte en un héroe griego legendario',
        59.99,
        'Acción'
    );


    DROP DATABASE IF EXISTS nexus;