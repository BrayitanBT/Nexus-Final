import React from 'react';
import { useCart } from '../context/CartContext';
import { obtenerInfoUsuario } from '../servicios/auth';
import { agregarAlCarrito } from '../servicios/carrito';
//css
import '../assests/css/Descatados.css';
//imgs
import Game1 from '../assests/img/game1.png';
import Game2 from '../assests/img/game2.png';
import Game3 from '../assests/img/game3.png';
import Game4 from '../assests/img/game4.png';

const juegos = [
  {
    id: 1,
    titulo: 'Assassin\'s Creed Valhalla',
    descripcion: 'Juego de aventura en la era vikinga con gráficos impresionantes y una historia épica',
    categoria: 'Acción',
    descuento: '-25%',
    precioNuevo: '$112.49',
    precioViejo: '$149.99',
    rating: 4.8,
    imagen: Game1
  },
  {
    id: 2,
    titulo: 'Far Cry 6',
    descripcion: 'Shooter en mundo abierto con una narrativa política envolvente',
    categoria: 'Acción',
    descuento: '-25%',
    precioNuevo: '$97.49',
    precioViejo: '$129.99',
    rating: 4.8,
    imagen: Game2
  },
  {
    id: 3,
    titulo: 'Just Dance 2024',
    descripcion: 'Juego de baile con las canciones más populares del momento',
    categoria: 'Música',
    descuento: '-25%',
    precioNuevo: '$67.49',
    precioViejo: '$89.99',
    rating: 4.8,
    imagen: Game3
  },
  {
    id: 4,
    titulo: 'Cyberpunk 2077',
    descripcion: 'RPG de acción en un mundo futurista distópico',
    categoria: 'RPG',
    descuento: '-25%',
    precioNuevo: '$149.99',
    precioViejo: '$199.99',
    rating: 4.8,
    imagen: Game4
  }
];

export default function Destacados() {
    const { addToCart } = useCart();

    const handleAddToCart = async (juego) => {
        // Verificar si el usuario está logueado
        const userInfo = obtenerInfoUsuario();
        
        if (!userInfo.logueado) {
            const confirmar = window.confirm('Debes iniciar sesión para agregar productos al carrito. ¿Deseas ir a la página de login?');
            if (confirmar) {
                window.location.href = '/Login';
            }
            return;
        }
        
        // Si está logueado, agregar al carrito del servidor
        try {
            // Usar el ID real del usuario logueado
            const usuarioId = userInfo.id;
            console.log('Agregando al carrito:', { usuarioId, videojuegoId: juego.id, nombre: juego.titulo });
            
            const resultado = await agregarAlCarrito(usuarioId, juego.id, 1);
            
            if (resultado.exito) {
                alert(`¡${juego.titulo} agregado al carrito!`);
            } else {
                alert('Error al agregar al carrito: ' + resultado.mensaje);
            }
        } catch (error) {
            console.error('Error al agregar al carrito:', error);
            alert('Error al agregar al carrito. Inténtalo de nuevo.');
        }
    };

    return (
        <section className="destacados-container">
            <div className="destacados-header">
                <div >
                    <h2><span>🎮 Juegos </span><strong>Destacados</strong></h2>
                    <p>Descubre nuestros títulos más innovadores y populares. Cada juego seleccionado cuidadosamente para una experiencia épica.</p>
                </div>
                <div>
                    <button className="btn-epicas">⚡ Ofertas Épicas</button>
                </div>
            </div>
            <div className="juegos-grid">
                {juegos.map(juego => (
                <div className="juego-card" key={juego.id}>
                    <div className="imagen-juego" style={{ backgroundImage: `url(${juego.imagen})` }}>
                    <span className="descuento">{juego.descuento}</span>
                    <span className="categoria">{juego.categoria}</span>
                    <span className="rating">⭐ {juego.rating}</span>
                    <button className="favorito">♥</button>
                    </div>
                    <div className="info-juego">
                    <h3>{juego.titulo}</h3>
                    <p>{juego.descripcion}</p>
                    <div className="precios">
                        <span className="precio-nuevo">{juego.precioNuevo}</span>
                        <span className="precio-viejo">{juego.precioViejo}</span>
                    </div>
                    <button 
                        className="btn-carrito" 
                        onClick={() => handleAddToCart(juego)}
                    >
                        🛒 Agregar al Carrito
                    </button>
                    </div>
                </div>
                ))}
            </div>
        </section>
    );
}
