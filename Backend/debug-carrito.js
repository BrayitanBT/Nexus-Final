const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'nexus'
});

async function debugCarrito() {
  console.log('🔍 DEBUG: Probando sistema de carrito...\n');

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

      // 3. Verificar carrito del usuario
      const usuarioId = user.Id_usuario;
      connection.query(
        `SELECT f.Id_factura, f.Estado, f.Fecha_compra as Fecha, df.Cantidad, df.Precio_unitario,
         v.Id_videojuego, v.Nombre_videojuego, v.Descripcion, v.Precio, v.Categoria
         FROM Factura f
         JOIN Detalle_factura df ON f.Id_factura = df.Id_factura
         JOIN Videojuego v ON df.Id_videojuego = v.Id_videojuego
         WHERE f.Id_usuario = ? AND f.Estado = 'pendiente'`,
        [usuarioId],
        (err, results) => {
          if (err) {
            console.error('❌ Error consultando carrito:', err);
            connection.end();
            return;
          }

          console.log('🛒 Carrito encontrado:', results.length, 'productos');
          results.forEach(item => {
            console.log(`  - ${item.Nombre_videojuego}: ${item.Cantidad} x $${item.Precio_unitario}`);
          });

          if (results.length === 0) {
            console.log('⚠️ El carrito está vacío');
          }

          connection.end();
        }
      );
    });
  });
}

debugCarrito(); 