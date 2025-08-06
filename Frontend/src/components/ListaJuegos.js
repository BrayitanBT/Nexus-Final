import React, { useState, useEffect } from 'react';
import GameCard from './GameCard';
import { obtenerVideojuegos } from '../servicios/videojuegos';
import { agregarAlCarrito } from '../servicios/carrito';
import { obtenerInfoUsuario } from '../servicios/auth';
import '../assests/css/GameCard.css';

const ListaJuegos = () => {
  const [videojuegos, setVideojuegos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const userInfo = obtenerInfoUsuario();

  useEffect(() => {
    cargarVideojuegos();
  }, []);

  const cargarVideojuegos = async () => {
    setCargando(true);
    const resultado = await obtenerVideojuegos();
    
    if (resultado.exito) {
      setVideojuegos(resultado.videojuegos);
    } else {
      console.error('Error al cargar videojuegos:', resultado.mensaje);
    }
    setCargando(false);
  };

  const handleAgregarAlCarrito = async (videojuegoId) => {
    if (!userInfo.logueado) {
      window.alert('Debes iniciar sesión para agregar productos al carrito');
      return;
    }

    // Asumiendo que el usuario Bryan tiene ID 1
    const usuarioId = userInfo.nombre === 'Bryan' ? 1 : 1;
    
    try {
      const resultado = await agregarAlCarrito(usuarioId, videojuegoId);
      
      if (resultado.exito) {
        window.alert('✅ Producto agregado al carrito exitosamente');
      } else {
        window.alert('❌ Error al agregar al carrito: ' + resultado.mensaje);
      }
    } catch (error) {
      console.error('Error al agregar al carrito:', error);
      window.alert('❌ Error de conexión al agregar al carrito');
    }
  };

  if (cargando) {
    return (
      <div style={{ 
        textAlign: 'center', 
        padding: '40px 20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '20px'
      }}>
        <div style={{
          width: '50px',
          height: '50px',
          border: '4px solid #f3f3f3',
          borderTop: '4px solid #667eea',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }}></div>
        <p style={{ color: '#666', fontSize: '16px' }}>Cargando videojuegos...</p>
      </div>
    );
  }

  if (videojuegos.length === 0) {
    return (
      <div style={{ 
        textAlign: 'center', 
        padding: '40px 20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '20px'
      }}>
        <div style={{ fontSize: '64px' }}>🎮</div>
        <h3 style={{ color: '#333', margin: '0' }}>No hay videojuegos disponibles</h3>
        <p style={{ color: '#666', margin: '0' }}>Intenta más tarde o contacta al administrador</p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
      {videojuegos.map((videojuego) => (
        <GameCard 
          key={videojuego.Id_videojuego} 
          videojuego={videojuego}
          onAgregarAlCarrito={handleAgregarAlCarrito}
        />
      ))}
    </div>
  );
};

export default ListaJuegos;