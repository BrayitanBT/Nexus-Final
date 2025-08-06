import React, { useState } from 'react';
import '../assests/css/CardsContainer.css';

const CardsContainer = ({ productos, onEliminar, onEditar }) => {
  const handleEliminar = (index) => {
    if (window.confirm('¿Estás seguro que quieres eliminar este producto?')) {
      onEliminar(index);
    }
  };

  const handleEditar = (index) => {
    onEditar(index);
  };

  return (
    <div className="cards-container">
      {productos.map((producto, index) => (
        <div className="card" key={index}>
          <h3 className="card-title">{producto.nombre}</h3>
          <p className="card-description">{producto.descripcion}</p>
          <p className="card-price">{producto.precio}</p>
          <div className="card-buttons">
            <button 
              className="edit-button"
              onClick={() => handleEditar(index)}
            >
              ✏️ Editar
            </button>
            <button 
              className="delete-button"
              onClick={() => handleEliminar(index)}
            >
              🗑 Eliminar
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CardsContainer;
