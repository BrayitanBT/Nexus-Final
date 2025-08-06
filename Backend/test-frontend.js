const fetch = require('node-fetch');

const BACKEND_URL = 'http://localhost:5000/api';

async function testFrontendRequests() {
  console.log('🧪 Probando comunicación frontend-backend...\n');

  // Test 1: Login
  console.log('1️⃣ Probando login...');
  try {
    const loginResponse = await fetch(`${BACKEND_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        email: 'bryan@example.com', 
        password: 'password123' 
      }),
    });

    const loginData = await loginResponse.json();
    console.log('Login response:', loginData);
    
    if (loginData.success) {
      console.log('✅ Login exitoso');
      
      // Test 2: Agregar al carrito
      console.log('\n2️⃣ Probando agregar al carrito...');
      const carritoResponse = await fetch(`${BACKEND_URL}/carrito/agregar`, {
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

      const carritoData = await carritoResponse.json();
      console.log('Carrito response:', carritoData);
      
      if (carritoResponse.ok) {
        console.log('✅ Agregar al carrito exitoso');
        
        // Test 3: Obtener carrito
        console.log('\n3️⃣ Probando obtener carrito...');
        const obtenerCarritoResponse = await fetch(`${BACKEND_URL}/carrito/1`);
        const carritoData2 = await obtenerCarritoResponse.json();
        console.log('Obtener carrito response:', carritoData2);
        
        if (obtenerCarritoResponse.ok) {
          console.log('✅ Obtener carrito exitoso');
        } else {
          console.log('❌ Error obteniendo carrito');
        }
      } else {
        console.log('❌ Error agregando al carrito');
      }
    } else {
      console.log('❌ Login falló');
    }
  } catch (error) {
    console.error('❌ Error en las pruebas:', error);
  }
}

testFrontendRequests(); 