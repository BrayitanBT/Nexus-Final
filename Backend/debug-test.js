const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'nexus'
});

async function debugTest() {
  console.log('🔍 DEBUG: Probando sistema completo...\n');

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

      // 3. Verificar videojuego
      connection.query('SELECT * FROM Videojuego WHERE Id_videojuego = ?', [1], (err, results) => {
        if (err) {
          console.error('❌ Error consultando videojuego:', err);
          connection.end();
          return;
        }

        if (results.length === 0) {
          console.error('❌ Videojuego ID 1 no encontrado');
          connection.end();
          return;
        }

        const juego = results[0];
        console.log('✅ Videojuego encontrado:', {
          id: juego.Id_videojuego,
          nombre: juego.Nombre_videojuego,
          precio: juego.Precio
        });

        // 4. Probar agregar al carrito
        console.log('\n🛒 Probando agregar al carrito...');
        const usuarioId = user.Id_usuario;
        const videojuegoId = 1;

        // Verificar factura pendiente
        connection.query(
          'SELECT Id_factura FROM Factura WHERE Id_usuario = ? AND Estado = "pendiente"',
          [usuarioId],
          (err, results) => {
            if (err) {
              console.error('❌ Error verificando factura:', err);
              connection.end();
              return;
            }

            console.log('📋 Facturas pendientes:', results.length);

            let facturaId;
            if (results.length === 0) {
              console.log('➕ Creando nueva factura...');
              connection.query(
                'INSERT INTO Factura (Id_usuario, Estado) VALUES (?, "pendiente")',
                [usuarioId],
                (err, result) => {
                  if (err) {
                    console.error('❌ Error creando factura:', err);
                    connection.end();
                    return;
                  }
                  facturaId = result.insertId;
                  console.log('✅ Factura creada con ID:', facturaId);
                  agregarProductoAFactura(facturaId, videojuegoId, 1);
                }
              );
            } else {
              facturaId = results[0].Id_factura;
              console.log('📋 Usando factura existente ID:', facturaId);
              agregarProductoAFactura(facturaId, videojuegoId, 1);
            }
          }
        );
      });
    });
  });
}

function agregarProductoAFactura(facturaId, videojuegoId, cantidad) {
  console.log('🔄 Agregando producto a factura...');
  
  // Obtener precio del videojuego
  connection.query(
    'SELECT Precio FROM Videojuego WHERE Id_videojuego = ?',
    [videojuegoId],
    (err, results) => {
      if (err) {
        console.error('❌ Error obteniendo precio:', err);
        connection.end();
        return;
      }
      
      if (results.length === 0) {
        console.error('❌ Videojuego no encontrado');
        connection.end();
        return;
      }
      
      const precio = results[0].Precio;
      console.log('💰 Precio del videojuego:', precio);
      
      // Verificar si el producto ya está en la factura
      connection.query(
        'SELECT * FROM Detalle_factura WHERE Id_factura = ? AND Id_videojuego = ?',
        [facturaId, videojuegoId],
        (err, results) => {
          if (err) {
            console.error('❌ Error verificando producto en factura:', err);
            connection.end();
            return;
          }
          
          if (results.length > 0) {
            console.log('📝 Producto ya existe, actualizando cantidad...');
            // Actualizar cantidad
            connection.query(
              'UPDATE Detalle_factura SET Cantidad = Cantidad + ? WHERE Id_factura = ? AND Id_videojuego = ?',
              [cantidad, facturaId, videojuegoId],
              (err, result) => {
                if (err) {
                  console.error('❌ Error actualizando cantidad:', err);
                } else {
                  console.log('✅ Cantidad actualizada correctamente');
                }
                connection.end();
              }
            );
          } else {
            console.log('➕ Agregando nuevo producto...');
            // Agregar nuevo producto
            connection.query(
              'INSERT INTO Detalle_factura (Id_factura, Id_videojuego, Cantidad, Precio_unitario) VALUES (?, ?, ?, ?)',
              [facturaId, videojuegoId, cantidad, precio],
              (err, result) => {
                if (err) {
                  console.error('❌ Error agregando producto:', err);
                } else {
                  console.log('✅ Producto agregado correctamente');
                }
                connection.end();
              }
            );
          }
        }
      );
    }
  );
}

debugTest(); 