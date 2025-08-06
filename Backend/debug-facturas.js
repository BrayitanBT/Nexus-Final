const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'nexus'
});

async function debugFacturas() {
  console.log('🔍 DEBUG: Probando sistema de facturas...\n');

  // 1. Verificar conexión a BD
  connection.connect((err) => {
    if (err) {
      console.error('❌ Error conectando a BD:', err);
      return;
    }
    console.log('✅ Conexión a BD exitosa');

    // 2. Verificar usuario Bryan
    connection.query('SELECT * FROM Usuario WHERE Email = ?', ['bryan@example.com'], (err, results) => {
      if (err) {
        console.error('❌ Error consultando usuario:', err);
        connection.end();
        return;
      }

      if (results.length === 0) {
        console.error('❌ Usuario Bryan no encontrado');
        connection.end();
        return;
      }

      const user = results[0];
      console.log('✅ Usuario encontrado:', {
        id: user.Id_usuario,
        nombre: user.Nombre,
        email: user.Email,
        tipo: user.Tipo
      });

      // 3. Verificar facturas del usuario
      const usuarioId = user.Id_usuario;
      connection.query(
        `SELECT f.Id_factura, f.Estado, f.Fecha_compra as Fecha, f.Metodo_pago as Tipo_pago, f.Total as Cantidad_pago,
         u.Nombre as Nombre_usuario, u.Email
         FROM Factura f
         JOIN Usuario u ON f.Id_usuario = u.Id_usuario
         WHERE f.Id_usuario = ?
         ORDER BY f.Fecha_compra DESC`,
        [usuarioId],
        (err, results) => {
          if (err) {
            console.error('❌ Error consultando facturas:', err);
            connection.end();
            return;
          }

          console.log('📄 Facturas encontradas:', results.length);
          results.forEach(factura => {
            console.log(`  - ID: ${factura.Id_factura}, Estado: ${factura.Estado}, Fecha: ${factura.Fecha}`);
          });

          // 4. Verificar detalles de la primera factura si existe
          if (results.length > 0) {
            const primeraFactura = results[0];
            console.log(`\n🔍 Verificando detalles de factura ${primeraFactura.Id_factura}...`);
            
            connection.query(
              `SELECT df.Cantidad, df.Precio_unitario, v.Id_videojuego, v.Nombre_videojuego, v.Descripcion, v.Precio, v.Categoria
               FROM Detalle_factura df
               JOIN Videojuego v ON df.Id_videojuego = v.Id_videojuego
               WHERE df.Id_factura = ?`,
              [primeraFactura.Id_factura],
              (err, detalles) => {
                if (err) {
                  console.error('❌ Error consultando detalles:', err);
                } else {
                  console.log('📋 Detalles encontrados:', detalles.length);
                  detalles.forEach(detalle => {
                    console.log(`  - ${detalle.Nombre_videojuego}: ${detalle.Cantidad} x $${detalle.Precio_unitario}`);
                  });
                }
                connection.end();
              }
            );
          } else {
            console.log('⚠️ No hay facturas para este usuario');
            connection.end();
          }
        }
      );
    });
  });
}

debugFacturas(); 