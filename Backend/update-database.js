const mysql = require('mysql2');

// Configuración de la base de datos
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // tu contraseña si tienes una
  database: 'nexus'
});

console.log('🔧 Actualizando estructura de la base de datos...');

connection.connect((err) => {
  if (err) {
    console.error('❌ Error al conectar con la base de datos:', err.message);
    return;
  }
  console.log('✅ Base de datos conectada correctamente.');
  
  // Actualizar tabla Usuario
  console.log('📝 Actualizando tabla Usuario...');
  connection.query(`
    ALTER TABLE Usuario 
    ADD COLUMN Apellido VARCHAR(50) NOT NULL DEFAULT '' AFTER Nombre,
    MODIFY COLUMN Password VARCHAR(255) NOT NULL,
    MODIFY COLUMN Tipo ENUM('admin', 'usuario') DEFAULT 'usuario'
  `, (err, results) => {
    if (err) {
      console.log('⚠️  Tabla Usuario ya actualizada o error:', err.message);
    } else {
      console.log('✅ Tabla Usuario actualizada.');
    }
    
    // Actualizar tabla Factura
    console.log('📝 Actualizando tabla Factura...');
    connection.query(`
      ALTER TABLE Factura 
      MODIFY COLUMN Id_usuario INT,
      MODIFY COLUMN Fecha_compra DATETIME DEFAULT CURRENT_TIMESTAMP,
      MODIFY COLUMN Total DECIMAL(10,2),
      MODIFY COLUMN Estado ENUM('pendiente', 'pagada', 'cancelada') DEFAULT 'pendiente',
      MODIFY COLUMN Metodo_pago VARCHAR(50)
    `, (err, results) => {
      if (err) {
        console.log('⚠️  Tabla Factura ya actualizada o error:', err.message);
      } else {
        console.log('✅ Tabla Factura actualizada.');
      }
      
      // Crear tabla Detalle_factura
      console.log('📝 Creando tabla Detalle_factura...');
      connection.query(`
        CREATE TABLE IF NOT EXISTS Detalle_factura (
          Id_detalle INT AUTO_INCREMENT PRIMARY KEY,
          Id_factura INT,
          Id_videojuego INT,
          Cantidad INT DEFAULT 1,
          Precio_unitario DECIMAL(10,2),
          FOREIGN KEY (Id_factura) REFERENCES Factura(Id_factura),
          FOREIGN KEY (Id_videojuego) REFERENCES Videojuego(Id_videojuego)
        )
      `, (err, results) => {
        if (err) {
          console.log('⚠️  Tabla Detalle_factura ya existe o error:', err.message);
        } else {
          console.log('✅ Tabla Detalle_factura creada.');
        }
        
        // Agregar Assassin's Creed Odyssey si no existe
        console.log('📝 Verificando Assassin\'s Creed Odyssey...');
        connection.query(`
          INSERT IGNORE INTO Videojuego (Nombre_videojuego, Descripcion, Precio, Categoria) 
          VALUES ('Assassin\'s Creed Odyssey', 'Embárcate en una odisea para forjar tu camino y convertirte en un héroe griego legendario', 59.99, 'Acción')
        `, (err, results) => {
          if (err) {
            console.log('⚠️  Error al agregar juego:', err.message);
          } else {
            console.log('✅ Assassin\'s Creed Odyssey agregado.');
          }
          
          connection.end();
          console.log('✅ Actualización completada.');
        });
      });
    });
  });
}); 