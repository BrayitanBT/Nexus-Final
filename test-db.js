const mysql = require('mysql2');

// Configuración de la base de datos
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // tu contraseña si tienes una
  database: 'nexus'
});

console.log('🔍 Probando conexión con la base de datos...');

connection.connect((err) => {
  if (err) {
    console.error('❌ Error al conectar con la base de datos:', err.message);
    return;
  }
  console.log('✅ Base de datos conectada correctamente.');
  
  // Probar consulta de usuarios
  connection.query('SELECT * FROM Usuario LIMIT 1', (err, results) => {
    if (err) {
      console.error('❌ Error al consultar usuarios:', err.message);
    } else {
      console.log('✅ Usuarios encontrados:', results.length);
    }
    
    // Probar consulta de videojuegos
    connection.query('SELECT * FROM Videojuego LIMIT 1', (err, results) => {
      if (err) {
        console.error('❌ Error al consultar videojuegos:', err.message);
      } else {
        console.log('✅ Videojuegos encontrados:', results.length);
      }
      
      // Probar consulta de facturas
      connection.query('SELECT * FROM Factura LIMIT 1', (err, results) => {
        if (err) {
          console.error('❌ Error al consultar facturas:', err.message);
        } else {
          console.log('✅ Facturas encontradas:', results.length);
        }
        
        // Probar consulta de detalles de factura
        connection.query('SELECT * FROM Detalle_factura LIMIT 1', (err, results) => {
          if (err) {
            console.error('❌ Error al consultar detalles de factura:', err.message);
          } else {
            console.log('✅ Detalles de factura encontrados:', results.length);
          }
          
          connection.end();
          console.log('✅ Pruebas completadas.');
        });
      });
    });
  });
}); 