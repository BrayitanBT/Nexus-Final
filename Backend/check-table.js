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

  // Verificar estructura de la tabla Factura
  connection.query('DESCRIBE Factura', (err, results) => {
    if (err) {
      console.error('❌ Error consultando estructura:', err);
    } else {
      console.log('📋 Estructura de tabla Factura:');
      results.forEach(col => {
        console.log(`  - ${col.Field}: ${col.Type} ${col.Null === 'YES' ? '(NULL)' : '(NOT NULL)'} ${col.Default ? `DEFAULT: ${col.Default}` : ''}`);
      });
    }
    
    // Verificar datos actuales
    connection.query('SELECT * FROM Factura', (err, results) => {
      if (err) {
        console.error('❌ Error consultando datos:', err);
      } else {
        console.log('\n📄 Datos actuales de Factura:');
        results.forEach(factura => {
          console.log(`  - ID: ${factura.Id_factura}, Usuario: ${factura.Id_usuario}, Estado: "${factura.Estado}", Fecha: ${factura.Fecha_compra}, Método: ${factura.Metodo_pago}, Total: ${factura.Total}`);
        });
      }
      connection.end();
    });
  });
}); 