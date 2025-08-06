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
  console.log('Conectado a la base de datos MySQL');
  
  // Insertar videojuegos
  const videojuegos = [
    {
      nombre: 'Assassin\'s Creed Valhalla',
      descripcion: 'Juego de aventura en la era vikinga con gráficos impresionantes y una historia épica',
      precio: 149.99,
      categoria: 'Acción'
    },
    {
      nombre: 'Far Cry 6',
      descripcion: 'Shooter en mundo abierto con una narrativa política envolvente',
      precio: 129.99,
      categoria: 'Acción'
    },
    {
      nombre: 'Just Dance 2024',
      descripcion: 'Juego de baile con las canciones más populares del momento',
      precio: 89.99,
      categoria: 'Música'
    },
    {
      nombre: 'Cyberpunk 2077',
      descripcion: 'RPG de acción en un mundo futurista distópico',
      precio: 199.99,
      categoria: 'RPG'
    },
    {
      nombre: 'Red Dead Redemption 2',
      descripcion: 'Western épico con una narrativa cinematográfica',
      precio: 169.99,
      categoria: 'Acción'
    },
    {
      nombre: 'Grand Theft Auto V',
      descripcion: 'Juego de mundo abierto con libertad total',
      precio: 139.99,
      categoria: 'Acción'
    },
    {
      nombre: 'FIFA 24',
      descripcion: 'Simulador de fútbol con gráficos realistas',
      precio: 99.99,
      categoria: 'Deportes'
    },
    {
      nombre: 'Call of Duty: Modern Warfare',
      descripcion: 'Shooter en primera persona con modo multijugador',
      precio: 119.99,
      categoria: 'FPS'
    }
  ];

  // Limpiar tabla primero
  connection.query('DELETE FROM Videojuego', (err) => {
    if (err) {
      console.error('Error limpiando tabla:', err);
      connection.end();
      return;
    }
    
    console.log('Tabla limpiada, insertando videojuegos...');
    
    // Insertar videojuegos uno por uno
    let insertados = 0;
    videojuegos.forEach((juego, index) => {
      const query = 'INSERT INTO Videojuego (Nombre_videojuego, Descripcion, Precio, Categoria) VALUES (?, ?, ?, ?)';
      connection.query(query, [juego.nombre, juego.descripcion, juego.precio, juego.categoria], (err, result) => {
        if (err) {
          console.error(`Error insertando juego ${index + 1}:`, err);
        } else {
          console.log(`✅ ${juego.nombre} insertado con ID: ${result.insertId}`);
          insertados++;
        }
        
        if (insertados === videojuegos.length) {
          console.log('\n🎉 Todos los videojuegos insertados correctamente!');
          connection.end();
        }
      });
    });
  });
}); 