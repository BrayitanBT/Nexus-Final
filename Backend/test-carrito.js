const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'nexus'
});

connection.connect((err) => {
  if (err) {
    console.error('Error conectando a la base de datos:', err);
    return;
  }
  console.log('✅ Conectado a la base de datos MySQL');
  
  // Verificar si existen usuarios
  connection.query('SELECT * FROM Usuario', (err, results) => {
    if (err) {
      console.error('Error consultando usuarios:', err);
      connection.end();
      return;
    }
    console.log('👥 Usuarios en la BD:', results.length);
    results.forEach(user => {
      console.log(`  - ID: ${user.Id_usuario}, Nombre: ${user.Nombre}, Email: ${user.Email}`);
    });
    
    // Verificar si existen videojuegos
    connection.query('SELECT * FROM Videojuego WHERE Id_videojuego IN (1,2,3,4,5,6,7,8)', (err, results) => {
      if (err) {
        console.error('Error consultando videojuegos:', err);
        connection.end();
        return;
      }
      console.log('🎮 Videojuegos en la BD:', results.length);
      results.forEach(juego => {
        console.log(`  - ID: ${juego.Id_videojuego}, Nombre: ${juego.Nombre_videojuego}, Precio: $${juego.Precio}`);
      });
      
      // Verificar estructura de la tabla Factura
      connection.query('DESCRIBE Factura', (err, results) => {
        if (err) {
          console.error('Error consultando estructura de Factura:', err);
          connection.end();
          return;
        }
        console.log('📋 Estructura de tabla Factura:');
        results.forEach(col => {
          console.log(`  - ${col.Field}: ${col.Type} ${col.Null === 'YES' ? '(NULL)' : '(NOT NULL)'}`);
        });
        
        // Verificar si existen facturas
        connection.query('SELECT * FROM Factura', (err, results) => {
          if (err) {
            console.error('Error consultando facturas:', err);
            connection.end();
            return;
          }
          console.log('🧾 Facturas en la BD:', results.length);
          results.forEach(factura => {
            console.log(`  - ID: ${factura.Id_factura}, Usuario: ${factura.Id_usuario}, Estado: ${factura.Estado}`);
          });
          
          // Probar agregar al carrito
          console.log('\n🛒 Probando agregar al carrito...');
          const usuarioId = 1;
          const videojuegoId = 1;
          
          // Verificar si ya existe una factura pendiente para el usuario
          connection.query(
            'SELECT Id_factura FROM Factura WHERE Id_usuario = ? AND Estado = "pendiente"',
            [usuarioId],
            (err, results) => {
              if (err) {
                console.error('❌ Error verificando factura pendiente:', err);
                connection.end();
                return;
              }
              
              console.log('📋 Facturas pendientes encontradas:', results.length);
              
              let facturaId;
              if (results.length === 0) {
                console.log('➕ Creando nueva factura...');
                // Crear nueva factura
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
  });
});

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