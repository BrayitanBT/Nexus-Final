import React, { useState } from 'react';
import { obtenerInfoUsuario } from '../servicios/auth';
import MisFacturas from './MisFacturas';
import ListaJuegos from './ListaJuegos';

const UserPanel = () => {
  const [vistaActiva, setVistaActiva] = useState('panel');
  const [mostrarJuegos, setMostrarJuegos] = useState(false);
  const userInfo = obtenerInfoUsuario();
  
  return (
    <div>
      {/* Panel superior con avatar y botones SIEMPRE visible */}
      <div style={{
        padding: '20px',
        backgroundColor: '#f8f9fa',
        borderRadius: '10px',
        margin: '20px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          marginBottom: '20px'
        }}>
          <div style={{
            width: '60px',
            height: '60px',
            backgroundColor: '#007bff',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '24px',
            color: 'white',
            marginRight: '15px'
          }}>
            👤
          </div>
          <div>
            <h2 style={{ margin: '0', color: '#333' }}>
              {userInfo.logueado ? userInfo.nombre : 'Usuario'}
            </h2>
            <p style={{ margin: '5px 0 0 0', color: '#666' }}>
              {userInfo.logueado ? userInfo.tipo : 'No logueado'}
            </p>
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '15px'
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '15px',
            borderRadius: '8px',
            border: '1px solid #e0e0e0',
            cursor: 'pointer',
            transition: 'transform 0.2s ease'
          }}
          onMouseEnter={(e) => e.target.style.transform = 'scale(1.02)'}
          onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          onClick={() => setMostrarJuegos((prev) => !prev)}
          >
            <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>🎮 Juegos</h3>
            <p style={{ margin: '0', color: '#666' }}>Ver tus juegos</p>
          </div>

          <div 
            style={{
              backgroundColor: 'white',
              padding: '15px',
              borderRadius: '8px',
              border: '1px solid #e0e0e0',
              cursor: 'pointer',
              transition: 'transform 0.2s ease'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.02)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            onClick={() => window.location.href = '/carrito'}
          >
            <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>🛒 Carrito</h3>
            <p style={{ margin: '0', color: '#666' }}>0 items en el carrito</p>
          </div>

          <div 
            style={{
              backgroundColor: 'white',
              padding: '15px',
              borderRadius: '8px',
              border: '1px solid #e0e0e0',
              cursor: 'pointer',
              transition: 'transform 0.2s ease'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.02)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            onClick={() => setVistaActiva('facturas')}
          >
            <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>📄 Mis Facturas</h3>
            <p style={{ margin: '0', color: '#666' }}>Historial de compras</p>
          </div>
        </div>
      </div>

      {/* Contenido dinámico debajo de los botones */}
      <div>
        {mostrarJuegos && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'center', margin: '20px 0' }}>
              <button 
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none',
                  padding: '10px 30px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '16px',
                  fontWeight: '500'
                }}
                onClick={() => setMostrarJuegos(false)}
              >
                Regresar
              </button>
            </div>
            {/* Título eliminado por solicitud */}
            <ListaJuegos />
          </div>
        )}
        {vistaActiva === 'facturas' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'center', margin: '20px 0' }}>
              <button 
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none',
                  padding: '10px 30px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '16px',
                  fontWeight: '500'
                }}
                onClick={() => setVistaActiva('panel')}
              >
                Regresar
              </button>
            </div>
            <MisFacturas />
          </div>
        )}
      </div>
    </div>
  );
};

export default UserPanel; 