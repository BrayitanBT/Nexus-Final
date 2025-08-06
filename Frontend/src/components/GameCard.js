import React from 'react';
import '../assests/css/GameCard.css';

const GameCard = ({ videojuego, onAgregarAlCarrito }) => {
  const handleAgregarAlCarrito = () => {
    console.log('Agregando al carrito:', videojuego);
    onAgregarAlCarrito(videojuego.Id_videojuego);
  };

  return (
    <div className="game-card">
      <div className="etiqueta-categoria">{videojuego.Categoria}</div>
      
      <div className="game-image">
        <div className="placeholder-image">🎮</div>
      </div>

      <div className="game-info">
        <h3>{videojuego.Nombre_videojuego}</h3>
        <p className="game-description">{videojuego.Descripcion}</p>
        <div className="precios">
          <span className="precio-oferta">${videojuego.Precio}</span>
        </div>
        <button 
          className="btn-jugar"
          onClick={handleAgregarAlCarrito}
        >
          🛒 Agregar al Carrito
        </button>
      </div>
    </div>
  );
};

export default GameCard;
