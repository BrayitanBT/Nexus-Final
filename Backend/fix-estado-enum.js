const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'nexus'
});

connection.connect((err) => {
  if (err) {
    console.error('❌ Error conectando a BD:', err);
    return;
  }
  console.log('✅ Conexión a BD exitosa');

  // Arreglar el estado usando el valor correcto del ENUM
  connection.query('UPDATE Factura SET Estado = "pagada" WHERE Id_factura = 1', (err, result) => {
    if (err) {
      console.error('❌ Error actualizando estado:', err);
    } else {
      console.log('✅ Estado actualizado correctamente a "pagada"');
      
      // Verificar el cambio
      connection.query('SELECT * FROM Factura WHERE Id_factura = 1', (err, results) => {
        if (err) {
          console.error('❌ Error verificando cambio:', err);
        } else {
          console.log('📋 Factura después del cambio:', results[0]);
        }
        connection.end();
      });
    }
  });
}); 