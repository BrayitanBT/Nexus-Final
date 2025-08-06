const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'nexus'
});

async function debugEstadoFacturas() {
  console.log('🔍 DEBUG: Verificando estado de facturas...\n');

  // 1. Verificar conexión a BD
  connection.connect((err) => {
    if (err) {
      console.error('❌ Error conectando a BD:', err);
      return;
    }
    console.log('✅ Conexión a BD exitosa');

    // 2. Verificar todas las facturas
    connection.query('SELECT * FROM Factura', (err, results) => {
      if (err) {
        console.error('❌ Error consultando facturas:', err);
        connection.end();
        return;
      }

      console.log('📄 Todas las facturas en la BD:');
      results.forEach(factura => {
        console.log(`  - ID: ${factura.Id_factura}, Usuario: ${factura.Id_usuario}, Estado: ${factura.Estado}, Fecha: ${factura.Fecha_compra}, Método: ${factura.Metodo_pago}, Total: ${factura.Total}`);
      });

      // 3. Verificar facturas del usuario Bryan
      connection.query(
        `SELECT f.Id_factura, f.Estado, f.Fecha_compra as Fecha, f.Metodo_pago as Tipo_pago, f.Total as Cantidad_pago,
         u.Nombre as Nombre_usuario, u.Email
         FROM Factura f
         JOIN Usuario u ON f.Id_usuario = u.Id_usuario
         WHERE f.Id_usuario = 1
         ORDER BY f.Fecha_compra DESC`,
        (err, results) => {
          if (err) {
            console.error('❌ Error consultando facturas del usuario:', err);
            connection.end();
            return;
          }

          console.log('\n📋 Facturas del usuario Bryan (como las ve el frontend):');
          results.forEach(factura => {
            console.log(`  - ID: ${factura.Id_factura}, Estado: ${factura.Estado}, Fecha: ${factura.Fecha}, Tipo_pago: ${factura.Tipo_pago}, Cantidad_pago: ${factura.Cantidad_pago}`);
          });

          connection.end();
        }
      );
    });
  });
}

debugEstadoFacturas(); 