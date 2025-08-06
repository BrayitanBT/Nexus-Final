// Servicio para manejo del carrito - Nexus Games
const BACKEND_URL = 'http://localhost:5000/api';

// Obtener carrito del usuario
export const obtenerCarrito = async (usuarioId) => {
  try {
    console.log('🛒 DEBUG: Obteniendo carrito para usuario ID:', usuarioId);
    console.log('📤 Enviando petición a:', `${BACKEND_URL}/carrito/${usuarioId}`);
    
    const response = await fetch(`${BACKEND_URL}/carrito/${usuarioId}`);
    console.log('📥 Response status:', response.status);
    console.log('📥 Response ok:', response.ok);
    
    const data = await response.json();
    console.log('📋 Respuesta del servidor (obtener carrito):', data);
    
    if (response.ok) {
      console.log('✅ Carrito obtenido exitosamente');
      return {
        exito: true,
        carrito: data
      };
    } else {
      console.error('❌ Error en la respuesta del carrito:', response.status, data);
      return {
        exito: false,
        mensaje: 'Error al obtener carrito'
      };
    }
  } catch (error) {
    console.error('❌ Error de conexión (obtener carrito):', error);
    return {
      exito: false,
      mensaje: 'Error de conexión'
    };
  }
};

// Agregar producto al carrito
export const agregarAlCarrito = async (usuarioId, videojuegoId, cantidad = 1) => {
  try {
    console.log('🛒 DEBUG: Iniciando agregarAlCarrito...');
    console.log('📋 Parámetros:', { usuarioId, videojuegoId, cantidad });
    
    const requestBody = {
      usuarioId,
      videojuegoId,
      cantidad
    };
    
    console.log('📤 Enviando petición a:', `${BACKEND_URL}/carrito/agregar`);
    console.log('📦 Body:', requestBody);
    
    const response = await fetch(`${BACKEND_URL}/carrito/agregar`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    console.log('📥 Response status:', response.status);
    console.log('📥 Response ok:', response.ok);

    const data = await response.json();
    console.log('📋 Respuesta del servidor (carrito):', data);

    if (response.ok) {
      console.log('✅ Petición exitosa');
      return {
        exito: true,
        mensaje: 'Producto agregado al carrito'
      };
    } else {
      console.error('❌ Error en la respuesta del carrito:', response.status, data);
      return {
        exito: false,
        mensaje: data.message || 'Error al agregar al carrito'
      };
    }
  } catch (error) {
    console.error('❌ Error de conexión (carrito):', error);
    return {
      exito: false,
      mensaje: 'Error de conexión'
    };
  }
};

// Remover producto del carrito
export const removerDelCarrito = async (facturaId, videojuegoId) => {
  try {
    const response = await fetch(`${BACKEND_URL}/carrito/remover/${facturaId}/${videojuegoId}`, {
      method: 'DELETE',
    });

    const data = await response.json();

    if (response.ok) {
      return {
        exito: true,
        mensaje: 'Producto removido del carrito'
      };
    } else {
      return {
        exito: false,
        mensaje: data.message || 'Error al remover del carrito'
      };
    }
  } catch (error) {
    console.error('Error:', error);
    return {
      exito: false,
      mensaje: 'Error de conexión'
    };
  }
};

// Actualizar cantidad en carrito
export const actualizarCantidad = async (facturaId, videojuegoId, cantidad) => {
  try {
    const response = await fetch(`${BACKEND_URL}/carrito/actualizar-cantidad`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        facturaId,
        videojuegoId,
        cantidad
      }),
    });

    const data = await response.json();

    if (response.ok) {
      return {
        exito: true,
        mensaje: 'Cantidad actualizada'
      };
    } else {
      return {
        exito: false,
        mensaje: data.message || 'Error al actualizar cantidad'
      };
    }
  } catch (error) {
    console.error('Error:', error);
    return {
      exito: false,
      mensaje: 'Error de conexión'
    };
  }
};

// Procesar compra
export const procesarCompra = async (facturaId, metodoPago, total) => {
  try {
    const response = await fetch(`${BACKEND_URL}/carrito/procesar-compra`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        facturaId,
        metodoPago,
        total
      }),
    });

    const data = await response.json();

    if (response.ok) {
      return {
        exito: true,
        mensaje: 'Compra procesada exitosamente'
      };
    } else {
      return {
        exito: false,
        mensaje: data.message || 'Error al procesar compra'
      };
    }
  } catch (error) {
    console.error('Error:', error);
    return {
      exito: false,
      mensaje: 'Error de conexión'
    };
  }
}; 