import React from 'react';

const TestCarrito = () => {
  const testBackendConnection = async () => {
    try {
      console.log('🔍 Probando conexión con el backend...');
      
      const response = await fetch('http://localhost:5000/api/videojuegos/obtener-todos');
      console.log('📡 Respuesta del servidor:', response.status);
      
      if (response.ok) {
        const data = await response.json();
        console.log('✅ Videojuegos obtenidos:', data.length);
        return true;
      } else {
        console.error('❌ Error en la respuesta:', response.status);
        return false;
      }
    } catch (error) {
      console.error('❌ Error de conexión:', error);
      return false;
    }
  };

  const testCarrito = async () => {
    try {
      console.log('🛒 Probando agregar al carrito...');
      
      const response = await fetch('http://localhost:5000/api/carrito/agregar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          usuarioId: 1,
          videojuegoId: 1,
          cantidad: 1
        }),
      });
      
      console.log('📡 Respuesta del carrito:', response.status);
      
      if (response.ok) {
        const data = await response.json();
        console.log('✅ Producto agregado:', data);
        return true;
      } else {
        const errorData = await response.json();
        console.error('❌ Error al agregar:', errorData);
        return false;
      }
    } catch (error) {
      console.error('❌ Error de conexión del carrito:', error);
      return false;
    }
  };

  const runTests = async () => {
    console.log('🧪 Iniciando pruebas...');
    
    const backendOk = await testBackendConnection();
    if (backendOk) {
      await testCarrito();
    }
  };

  return (
    <div style={{ padding: '20px', background: '#f0f0f0', margin: '10px' }}>
      <h3>🧪 Pruebas del Carrito</h3>
      <button onClick={runTests} style={{ padding: '10px', margin: '5px' }}>
        Ejecutar Pruebas
      </button>
      <p>Revisa la consola del navegador para ver los resultados</p>
    </div>
  );
};

export default TestCarrito; 