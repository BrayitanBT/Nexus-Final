const mysql = require('mysql2');

// Configuración de la base de datos
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // tu contraseña si tienes una
  database: 'nexus'
});

// Probar conexión
connection.connect((err) => {
  if (err) {
    console.error('❌ Error al conectar con la base de datos:', err);
    return;
  }
  console.log('✅ Base de datos conectada correctamente.');
  
  // Probar consulta simple
  connection.query('SELECT * FROM Usuario LIMIT 1', (err, results) => {
    if (err) {
      console.error('❌ Error al consultar usuarios:', err);
    } else {
      console.log('✅ Consulta de usuarios exitosa:', results);
    }
    
    // Probar consulta de videojuegos
    connection.query('SELECT * FROM Videojuego LIMIT 1', (err, results) => {
      if (err) {
        console.error('❌ Error al consultar videojuegos:', err);
      } else {
        console.log('✅ Consulta de videojuegos exitosa:', results);
      }
      
      connection.end();
    });
  });
}); 