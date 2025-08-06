const fetch = require('node-fetch');

const BACKEND_URL = 'http://localhost:5000/api';

async function testBackend() {
  console.log('🔍 Probando conexión con el backend...');
  
  try {
    // Probar endpoint de videojuegos
    console.log('\n📋 Probando endpoint de videojuegos...');
    const response = await fetch(`${BACKEND_URL}/videojuegos/obtener-todos`);
    
    if (!response.ok) {
      console.error('❌ Error en la respuesta:', response.status);
      return;
    }
    
    const data = await response.json();
    console.log('✅ Videojuegos obtenidos:', data.length, 'videojuegos');
    
  } catch (error) {
    console.error('❌ Error en la prueba:', error.message);
  }
}

testBackend(); 