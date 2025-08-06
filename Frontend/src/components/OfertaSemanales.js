import React from 'react';
import '../assests/css/OfertaSemanales.css';
import { useCart } from '../context/CartContext'; 
import { obtenerInfoUsuario } from '../servicios/auth';
import { agregarAlCarrito } from '../servicios/carrito';
import Game1 from '../assests/img/game1.png';
import Game2 from '../assests/img/game2.png';
import Game3 from '../assests/img/game3.png';
import Game4 from '../assests/img/game4.png';

const juegos = [
  {
    id: 5,
    nombre: 'The Witcher 3: Wild Hunt',
    genero: 'RPG',
    descuento: '50%',
    precioDescuento: '$39.99',
    precioOriginal: '$79.99',
    rating: 4.8,
    imagen: Game1
  },
  {
    id: 6,
    nombre: 'Red Dead Redemption 2',
    genero: 'Acción',
    descuento: '67%',
    precioDescuento: '$56.09',
    precioOriginal: '$169.99',
    rating: 4.8,
    imagen: Game2
  },
  {
    id: 7,
    nombre: 'Grand Theft Auto V',
    genero: 'Acción',
    descuento: '67%',
    precioDescuento: '$46.19',
    precioOriginal: '$139.99',
    rating: 4.8,
    imagen: Game3
  },
  {
    id: 8,
    nombre: 'FIFA 24',
    genero: 'Deportes',
    descuento: '62%',
    precioDescuento: '$37.99',
    precioOriginal: '$99.99',
    rating: 4.8,
    imagen: Game4
  }
];

const OfertasSemanales = () => {
  const { addToCart } = useCart(); 

  const handleAddToCart = async (juego) => {
    console.log('🔍 DEBUG: Iniciando handleAddToCart...');
    
    // Verificar si el usuario está logueado
    const userInfo = obtenerInfoUsuario();
    console.log('👤 UserInfo:', userInfo);
    
    if (!userInfo.logueado) {
      console.log('❌ Usuario no logueado');
      const confirmar = window.confirm('Debes iniciar sesión para agregar productos al carrito. ¿Deseas ir a la página de login?');
      if (confirmar) {
        window.location.href = '/Login';
      }
      return;
    }
    
    console.log('✅ Usuario logueado, procediendo...');
    
    // Si está logueado, agregar al carrito del servidor
    try {
      // Usar el ID real del usuario logueado
      const usuarioId = userInfo.id;
      console.log('🛒 Agregando al carrito:', { 
        usuarioId, 
        videojuegoId: juego.id, 
        nombre: juego.nombre,
        userInfo: userInfo 
      });
      
      const resultado = await agregarAlCarrito(usuarioId, juego.id, 1);
      console.log('📋 Resultado:', resultado);
      
      if (resultado.exito) {
        alert(`¡${juego.nombre} agregado al carrito!`);
      } else {
        alert('Error al agregar al carrito: ' + resultado.mensaje);
      }
    } catch (error) {
      console.error('❌ Error al agregar al carrito:', error);
      alert('Error al agregar al carrito. Inténtalo de nuevo.');
    }
  };

  return (
    <section className="ofertas-semanales">
      <div className="encabezado">
        <h2> Ofertas Semanales</h2>
        <span className="etiqueta-descuento">Hasta 67% de Descuento</span>
      </div>
      <div className="contenedor-cards">
        {juegos.map((juego) => (
          <div className="card-juego" key={juego.id}>
            <div className="imagen-contenedor">
              <span className="descuento">{`-${juego.descuento}`}</span>
              <img src={juego.imagen} alt={juego.nombre} />
              <div className="info-genero">
                <span className="genero">{juego.genero}</span>
                <span className="rating">{juego.rating}</span>
              </div>
              {juego.tieneTrailer && (
                <button className="btn-trailer">🎬 Tráiler</button>
              )}
            </div>
            <div className="info-juego">
              <h3>{juego.nombre}</h3>
              <p>Una experiencia gaming revolucionaria que redefine la diversión.</p>
              <div className="precios">
                <span className="precio-descuento">{juego.precioDescuento}</span>
                <span className="precio-original">{juego.precioOriginal}</span>
              </div>
              <button
                className="btn-carrito"
                onClick={() => handleAddToCart(juego)}
              >
                Agregar al Carrito
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OfertasSemanales;