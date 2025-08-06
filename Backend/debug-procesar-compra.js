const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'nexus'
});

async function debugProcesarCompra() {
  console.log('🔍 DEBUG: Probando procesamiento de compra...\n');

  // 1. Verificar conexión a BD
  connection.connect((err) => {
    if (err) {
      console.error('❌ Error conectando a BD:', err);
      return;
    }
    console.log('✅ Conexión a BD exitosa');

    // 2. Verificar factura pendiente
    connection.query('SELECT * FROM Factura WHERE Estado = "pendiente"', (err, results) => {
      if (err) {
        console.error('❌ Error consultando facturas:', err);
        connection.end();
        return;
      }

      if (results.length === 0) {
        console.log('⚠️ No hay facturas pendientes');
        connection.end();
        return;
      }

      const factura = results[0];
      console.log('✅ Factura pendiente encontrada:', {
        id: factura.Id_factura,
        usuario: factura.Id_usuario,
        estado: factura.Estado,
        fecha: factura.Fecha_compra
      });

      // 3. Verificar detalles de la factura
      connection.query(
        'SELECT * FROM Detalle_factura WHERE Id_factura = ?',
        [factura.Id_factura],
        (err, detalles) => {
          if (err) {
            console.error('❌ Error consultando detalles:', err);
            connection.end();
            return;
          }

          console.log('📋 Detalles de la factura:', detalles.length, 'productos');
          let total = 0;
          detalles.forEach(detalle => {
            const subtotal = detalle.Cantidad * detalle.Precio_unitario;
            total += subtotal;
            console.log(`  - Cantidad: ${detalle.Cantidad}, Precio: $${detalle.Precio_unitario}, Subtotal: $${subtotal}`);
          });
          console.log(`💰 Total de la factura: $${total.toFixed(2)}`);

          // 4. Simular procesamiento de compra
          console.log('\n🔄 Simulando procesamiento de compra...');
          const metodoPago = 'Tarjeta de Crédito';
          
          connection.query(
            'UPDATE Factura SET Estado = "pagado", Metodo_pago = ?, Total = ? WHERE Id_factura = ?',
            [metodoPago, total, factura.Id_factura],
            (err, result) => {
              if (err) {
                console.error('❌ Error procesando compra:', err);
              } else {
                console.log('✅ Compra procesada exitosamente');
                console.log('📊 Factura actualizada:', {
                  estado: 'pagado',
                  metodoPago: metodoPago,
                  total: total
                });
              }
              connection.end();
            }
          );
        }
      );
    });
  });
}

debugProcesarCompra(); 