const mysql = require('mysql2');

// Configuración de la base de datos
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // tu contraseña si tienes una
  database: 'nexus'
});

console.log('🔍 Verificando tablas en la base de datos...');

connection.connect((err) => {
  if (err) {
    console.error('❌ Error al conectar con la base de datos:', err.message);
    return;
  }
  console.log('✅ Base de datos conectada correctamente.');
  
  // Mostrar todas las tablas
  connection.query('SHOW TABLES', (err, results) => {
    if (err) {
      console.error('❌ Error al consultar tablas:', err.message);
    } else {
      console.log('📋 Tablas existentes:');
      results.forEach(table => {
        const tableName = Object.values(table)[0];
        console.log(`  - ${tableName}`);
      });
    }
    
    // Verificar estructura de la tabla Factura
    connection.query('DESCRIBE Factura', (err, results) => {
      if (err) {
        console.error('❌ Error al describir tabla Factura:', err.message);
      } else {
        console.log('\n📋 Estructura de la tabla Factura:');
        results.forEach(column => {
          console.log(`  - ${column.Field}: ${column.Type} ${column.Null === 'YES' ? 'NULL' : 'NOT NULL'}`);
        });
      }
      
      connection.end();
      console.log('\n✅ Verificación completada.');
    });
  });
}); 