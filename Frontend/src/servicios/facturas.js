// Eliminar factura
export const eliminarFactura = async (facturaId) => {
  try {
    const response = await fetch(`http://localhost:5000/api/facturas/${facturaId}`, {
      method: 'DELETE',
    });
    const data = await response.json();
    if (response.ok) {
      return { exito: true, mensaje: data.message };
    } else {
      return { exito: false, mensaje: data.message || 'Error al eliminar factura' };
    }
  } catch (error) {
    return { exito: false, mensaje: 'Error de conexión' };
  }
};

// Editar factura
export const editarFactura = async (facturaId, datos) => {
  try {
    const response = await fetch(`http://localhost:5000/api/facturas/editar/${facturaId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos),
    });
    const data = await response.json();
    if (response.ok) {
      return { exito: true, mensaje: data.message };
    } else {
      return { exito: false, mensaje: data.message || 'Error al editar factura' };
    }
  } catch (error) {
    return { exito: false, mensaje: 'Error de conexión' };
  }
};
// Servicio para manejo de facturas - Nexus Games
const BACKEND_URL = 'http://localhost:5000/api';

// Obtener facturas de un usuario específico
export const obtenerFacturasUsuario = async (usuarioId) => {
  try {
    console.log('📄 DEBUG: Obteniendo facturas para usuario ID:', usuarioId);
    console.log('📤 Enviando petición a:', `${BACKEND_URL}/facturas/usuario/${usuarioId}`);
    
    const response = await fetch(`${BACKEND_URL}/facturas/usuario/${usuarioId}`);
    console.log('📥 Response status:', response.status);
    console.log('📥 Response ok:', response.ok);
    
    const data = await response.json();
    console.log('📋 Respuesta del servidor (facturas):', data);
    
    if (response.ok) {
      console.log('✅ Facturas obtenidas exitosamente');
      return {
        exito: true,
        facturas: data
      };
    } else {
      console.error('❌ Error en la respuesta de facturas:', response.status, data);
      return {
        exito: false,
        mensaje: 'Error al obtener facturas'
      };
    }
  } catch (error) {
    console.error('❌ Error de conexión (facturas):', error);
    return {
      exito: false,
      mensaje: 'Error de conexión'
    };
  }
};

// Obtener detalles de una factura específica
export const obtenerDetallesFactura = async (facturaId) => {
  try {
    const response = await fetch(`${BACKEND_URL}/facturas/${facturaId}/detalles`);
    const data = await response.json();
    
    if (response.ok) {
      return {
        exito: true,
        detalles: data
      };
    } else {
      return {
        exito: false,
        mensaje: 'Error al obtener detalles de factura'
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

// Obtener todas las facturas (para admin)
export const obtenerTodasFacturas = async () => {
  try {
    const response = await fetch(`${BACKEND_URL}/facturas/todas`);
    const data = await response.json();
    
    if (response.ok) {
      return {
        exito: true,
        facturas: data
      };
    } else {
      return {
        exito: false,
        mensaje: 'Error al obtener facturas'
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

// Obtener solo facturas pagadas (para admin)
export const obtenerFacturasPagadas = async () => {
  try {
    const response = await fetch(`${BACKEND_URL}/facturas/pagadas`);
    const data = await response.json();
    
    if (response.ok) {
      return {
        exito: true,
        facturas: data
      };
    } else {
      return {
        exito: false,
        mensaje: 'Error al obtener facturas pagadas'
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