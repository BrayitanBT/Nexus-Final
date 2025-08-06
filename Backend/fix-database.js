const mysql = require('mysql2');

// Configuración de la base de datos
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // tu contraseña si tienes una
  database: 'nexus'
});

console.log('🔧 Arreglando estructura de la base de datos...');

connection.connect((err) => {
  if (err) {
    console.error('❌ Error al conectar con la base de datos:', err.message);
    return;
  }
  console.log('✅ Base de datos conectada correctamente.');
  
  // Agregar Assassin's Creed Odyssey
  console.log('📝 Agregando Assassin\'s Creed Odyssey...');
  connection.query(`
    INSERT IGNORE INTO Videojuego (Nombre_videojuego, Descripcion, Precio, Categoria) 
    VALUES ('Assassin\\'s Creed Odyssey', 'Embárcate en una odisea para forjar tu camino y convertirte en un héroe griego legendario', 59.99, 'Acción')
  `, (err, results) => {
    if (err) {
      console.log('⚠️  Error al agregar juego:', err.message);
    } else {
      console.log('✅ Assassin\'s Creed Odyssey agregado.');
    }
    
    // Verificar estructura actual
    console.log('📝 Verificando estructura actual...');
    connection.query('DESCRIBE Factura', (err, results) => {
      if (err) {
        console.log('❌ Error al describir Factura:', err.message);
      } else {
        console.log('📋 Estructura actual de Factura:');
        results.forEach(column => {
          console.log(`  - ${column.Field}: ${column.Type}`);
        });
      }
      
      connection.end();
      console.log('✅ Verificación completada.');
    });
  });
}); 