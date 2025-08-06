const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();

// ...existing code...

// ===== CONFIGURACIÓN DE LA BASE DE DATOS =====
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // tu contraseña si tienes una
  database: 'nexus'
});

connection.connect((err) => {
  if (err) throw err;
  console.log('Base de datos conectada correctamente.');
});


const PORT = 5000;

// Configuración simple de CORS para desarrollo
app.use(cors({
  origin: true,
  credentials: true
}));

app.use(bodyParser.json());

// Importar y usar el router de facturas-admin.js
const facturasAdminRouter = require('./facturas-admin');
app.use(facturasAdminRouter);

// ===== ENTIDAD: VIDEOJUEGOS =====

// Obtener todos los videojuegos
app.get('/api/videojuegos/obtener-todos', (req, res) => {
  connection.query('SELECT * FROM Videojuego', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// Crear nuevo videojuego
app.post('/api/videojuegos/crear-nuevo', (req, res) => {
  const { Nombre_videojuego, Descripcion, Categoria, Precio } = req.body;
  connection.query(
    'INSERT INTO Videojuego (Nombre_videojuego, Descripcion, Categoria, Precio) VALUES (?, ?, ?, ?)',
    [Nombre_videojuego, Descripcion, Categoria, Precio],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.status(201).json({ message: 'Videojuego creado', id: result.insertId });
    }
  );
});

// Actualizar videojuego
app.put('/api/videojuegos/actualizar/:id', (req, res) => {
  const { id } = req.params;
  const { Nombre_videojuego, Descripcion, Categoria, Precio } = req.body;
  connection.query(
    'UPDATE Videojuego SET Nombre_videojuego = ?, Descripcion = ?, Categoria = ?, Precio = ? WHERE Id_videojuego = ?',
    [Nombre_videojuego, Descripcion, Categoria, Precio, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Videojuego actualizado' });
    }
  );
});

// Eliminar videojuego
app.delete('/api/videojuegos/eliminar/:id', (req, res) => {
  const { id } = req.params;
  connection.query(
    'DELETE FROM Videojuego WHERE Id_videojuego = ?',
    [id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Videojuego eliminado' });
    }
  );
});

// ===== ENTIDAD: CARRITO =====

// Obtener carrito del usuario
app.get('/api/carrito/:usuarioId', (req, res) => {
  const { usuarioId } = req.params;
  connection.query(
    `SELECT f.Id_factura, f.Estado, f.Fecha_compra as Fecha, df.Cantidad, df.Precio_unitario,
     v.Id_videojuego, v.Nombre_videojuego, v.Descripcion, v.Precio, v.Categoria
     FROM Factura f
     JOIN Detalle_factura df ON f.Id_factura = df.Id_factura
     JOIN Videojuego v ON df.Id_videojuego = v.Id_videojuego
     WHERE f.Id_usuario = ? AND f.Estado = 'pendiente'`,
    [usuarioId],
    (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json(results);
    }
  );
});

// Agregar producto al carrito
app.post('/api/carrito/agregar', (req, res) => {
  const { usuarioId, videojuegoId, cantidad = 1 } = req.body;
  
  // Verificar si ya existe una factura pendiente para el usuario
  connection.query(
    'SELECT Id_factura FROM Factura WHERE Id_usuario = ? AND Estado = "pendiente"',
    [usuarioId],
    (err, results) => {
      if (err) return res.status(500).json({ error: err });
      
      let facturaId;
      if (results.length === 0) {
        // Crear nueva factura
        connection.query(
          'INSERT INTO Factura (Id_usuario, Estado) VALUES (?, "pendiente")',
          [usuarioId],
          (err, result) => {
            if (err) return res.status(500).json({ error: err });
            facturaId = result.insertId;
            agregarProductoAFactura(facturaId, videojuegoId, cantidad, res);
          }
        );
      } else {
        facturaId = results[0].Id_factura;
        agregarProductoAFactura(facturaId, videojuegoId, cantidad, res);
      }
    }
  );
});

function agregarProductoAFactura(facturaId, videojuegoId, cantidad, res) {
  // Obtener precio del videojuego
  connection.query(
    'SELECT Precio FROM Videojuego WHERE Id_videojuego = ?',
    [videojuegoId],
    (err, results) => {
      if (err) return res.status(500).json({ error: err });
      
      if (results.length === 0) {
        return res.status(404).json({ error: 'Videojuego no encontrado' });
      }
      
      const precio = results[0].Precio;
      
      // Verificar si el producto ya está en la factura
      connection.query(
        'SELECT * FROM Detalle_factura WHERE Id_factura = ? AND Id_videojuego = ?',
        [facturaId, videojuegoId],
        (err, results) => {
          if (err) return res.status(500).json({ error: err });
          
          if (results.length > 0) {
            // Actualizar cantidad
            connection.query(
              'UPDATE Detalle_factura SET Cantidad = Cantidad + ? WHERE Id_factura = ? AND Id_videojuego = ?',
              [cantidad, facturaId, videojuegoId],
              (err, result) => {
                if (err) return res.status(500).json({ error: err });
                res.json({ message: 'Producto agregado al carrito' });
              }
            );
          } else {
            // Agregar nuevo producto
            connection.query(
              'INSERT INTO Detalle_factura (Id_factura, Id_videojuego, Cantidad, Precio_unitario) VALUES (?, ?, ?, ?)',
              [facturaId, videojuegoId, cantidad, precio],
              (err, result) => {
                if (err) return res.status(500).json({ error: err });
                res.json({ message: 'Producto agregado al carrito' });
              }
            );
          }
        }
      );
    }
  );
}

// Remover producto del carrito
app.delete('/api/carrito/remover/:facturaId/:videojuegoId', (req, res) => {
  const { facturaId, videojuegoId } = req.params;
  connection.query(
    'DELETE FROM Detalle_factura WHERE Id_factura = ? AND Id_videojuego = ?',
    [facturaId, videojuegoId],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Producto removido del carrito' });
    }
  );
});

// Actualizar cantidad en carrito
app.put('/api/carrito/actualizar-cantidad', (req, res) => {
  const { facturaId, videojuegoId, cantidad } = req.body;
  connection.query(
    'UPDATE Detalle_factura SET Cantidad = ? WHERE Id_factura = ? AND Id_videojuego = ?',
    [cantidad, facturaId, videojuegoId],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Cantidad actualizada' });
    }
  );
});

// Procesar compra (cambiar estado de factura a pagada)
app.post('/api/carrito/procesar-compra', (req, res) => {
  const { facturaId, metodoPago, total } = req.body;
  connection.query(
    'UPDATE Factura SET Estado = "pagada", Metodo_pago = ?, Total = ? WHERE Id_factura = ?',
    [metodoPago, total, facturaId],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Compra procesada exitosamente' });
    }
  );
});

// ===== ENTIDAD: FACTURAS =====

// Obtener facturas de un usuario específico
app.get('/api/facturas/usuario/:usuarioId', (req, res) => {
  const { usuarioId } = req.params;
  connection.query(
    `SELECT f.Id_factura, f.Estado, f.Fecha_compra as Fecha, f.Metodo_pago as Tipo_pago, f.Total as Cantidad_pago,
     u.Nombre as Nombre_usuario, u.Email
     FROM Factura f
     JOIN Usuario u ON f.Id_usuario = u.Id_usuario
     WHERE f.Id_usuario = ?
     ORDER BY f.Fecha_compra DESC`,
    [usuarioId],
    (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json(results);
    }
  );
});

// Obtener detalles de una factura específica
app.get('/api/facturas/:facturaId/detalles', (req, res) => {
  const { facturaId } = req.params;
  connection.query(
    `SELECT df.Cantidad, df.Precio_unitario, v.Id_videojuego, v.Nombre_videojuego, v.Descripcion, v.Precio, v.Categoria
     FROM Detalle_factura df
     JOIN Videojuego v ON df.Id_videojuego = v.Id_videojuego
     WHERE df.Id_factura = ?`,
    [facturaId],
    (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json(results);
    }
  );
});

// Obtener todas las facturas (para admin)
app.get('/api/facturas/todas', (req, res) => {
  connection.query(
    `SELECT f.Id_factura, f.Estado, f.Fecha_compra as Fecha, f.Metodo_pago as Tipo_pago, f.Total as Cantidad_pago,
     u.Id_usuario, u.Nombre as Nombre_usuario, u.Email
     FROM Factura f
     JOIN Usuario u ON f.Id_usuario = u.Id_usuario
     ORDER BY f.Fecha_compra DESC`,
    (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json(results);
    }
  );
});

// Obtener solo facturas pagadas (para admin)
app.get('/api/facturas/pagadas', (req, res) => {
  connection.query(
    `SELECT f.Id_factura, f.Estado, f.Fecha_compra as Fecha, f.Metodo_pago as Tipo_pago, f.Total as Cantidad_pago,
     u.Id_usuario, u.Nombre as Nombre_usuario, u.Email
     FROM Factura f
     JOIN Usuario u ON f.Id_usuario = u.Id_usuario
     WHERE f.Estado = 'pagado'
     ORDER BY f.Fecha_compra DESC`,
    (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json(results);
    }
  );
});

// ===== ENTIDAD: USUARIOS =====

// Obtener todos los usuarios
app.get('/api/usuarios/obtener-todos', (req, res) => {
  connection.query('SELECT * FROM Usuario', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// Crear nuevo usuario
app.post('/api/usuarios/crear-nuevo', (req, res) => {
  const { Nombre, Email, Contraseña, Tipo_usuario } = req.body;
  
  // Verificar si el email ya existe
  connection.query(
    'SELECT * FROM Usuario WHERE Email = ?',
    [Email],
    (err, results) => {
      if (err) {
        return res.status(500).json({ 
          success: false, 
          message: 'Error en el servidor' 
        });
      }

      if (results.length > 0) {
        return res.status(400).json({ 
          success: false, 
          message: 'El email ya está registrado' 
        });
      }

      // Crear nuevo usuario
      connection.query(
        'INSERT INTO Usuario (Nombre, Apellido, Email, Password, Tipo) VALUES (?, ?, ?, ?, ?)',
        [Nombre, Nombre, Email, Contraseña, Tipo_usuario],
        (err, result) => {
          if (err) {
            return res.status(500).json({ 
              success: false, 
              message: 'Error al crear usuario' 
            });
          }

          res.status(201).json({
            success: true,
            message: 'Usuario creado exitosamente',
            userId: result.insertId
          });
        }
      );
    }
  );
});

// Actualizar usuario
app.put('/api/usuarios/actualizar/:id', (req, res) => {
  const { id } = req.params;
  const { Nombre, Email, Contraseña, Tipo_usuario } = req.body;
  connection.query(
    'UPDATE Usuario SET Nombre = ?, Apellido = ?, Email = ?, Password = ?, Tipo = ? WHERE Id_usuario = ?',
    [Nombre, Nombre, Email, Contraseña, Tipo_usuario, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Usuario actualizado' });
    }
  );
});

// Eliminar usuario
app.delete('/api/usuarios/eliminar/:id', (req, res) => {
  const { id } = req.params;
  connection.query(
    'DELETE FROM Usuario WHERE Id_usuario = ?',
    [id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Usuario eliminado' });
    }
  );
});

// Login de usuario
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({ 
      success: false, 
      message: 'Email y contraseña son requeridos' 
    });
  }

  connection.query(
    'SELECT * FROM Usuario WHERE Email = ? AND Password = ?',
    [email, password],
    (err, results) => {
      if (err) {
        return res.status(500).json({ 
          success: false, 
          message: 'Error en el servidor' 
        });
      }

      if (results.length === 0) {
        return res.status(401).json({ 
          success: false, 
          message: 'Credenciales incorrectas' 
        });
      }

      const user = results[0];
      
      // No enviar la contraseña en la respuesta
      delete user.Password;
      
      res.json({
        success: true,
        message: 'Login exitoso',
        user: user,
        redirectTo: user.Tipo === 'admin' ? '/Admin' : '/User'
      });
    }
  );
});

// Registro de usuario
app.post('/api/auth/register', (req, res) => {
  const { nombre, email, password, tipo_usuario = 'cliente' } = req.body;
  
  if (!nombre || !email || !password) {
    return res.status(400).json({ 
      success: false, 
      message: 'Nombre, email y contraseña son requeridos' 
    });
  }

  // Verificar si el email ya existe
  connection.query(
    'SELECT * FROM Usuario WHERE Email = ?',
    [email],
    (err, results) => {
      if (err) {
        return res.status(500).json({ 
          success: false, 
          message: 'Error en el servidor' 
        });
      }

      if (results.length > 0) {
        return res.status(400).json({ 
          success: false, 
          message: 'El email ya está registrado' 
        });
      }

      // Crear nuevo usuario
      connection.query(
        'INSERT INTO Usuario (Nombre, Apellido, Email, Password, Tipo) VALUES (?, ?, ?, ?, ?)',
        [nombre, nombre, email, password, tipo_usuario],
        (err, result) => {
          if (err) {
            return res.status(500).json({ 
              success: false, 
              message: 'Error al crear usuario' 
            });
          }

          res.status(201).json({
            success: true,
            message: 'Usuario registrado exitosamente',
            userId: result.insertId
          });
        }
      );
    }
  );
});

// ===== INICIO DEL SERVIDOR =====

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
