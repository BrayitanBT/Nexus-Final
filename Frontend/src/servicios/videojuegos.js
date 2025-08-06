// Servicio para manejo de videojuegos - Nexus Games
const BACKEND_URL = 'http://localhost:5000/api';

// Obtener todos los videojuegos
export const obtenerVideojuegos = async () => {
  try {
    console.log('Obteniendo videojuegos desde:', `${BACKEND_URL}/videojuegos/obtener-todos`);
    const response = await fetch(`${BACKEND_URL}/videojuegos/obtener-todos`);
    const data = await response.json();
    
    console.log('Respuesta del servidor:', data);
    
    if (response.ok) {
      return {
        exito: true,
        videojuegos: data
      };
    } else {
      console.error('Error en la respuesta:', response.status, data);
      return {
        exito: false,
        mensaje: 'Error al obtener videojuegos'
      };
    }
  } catch (error) {
    console.error('Error de conexión:', error);
    return {
      exito: false,
      mensaje: 'Error de conexión'
    };
  }
};

// Crear nuevo videojuego
export const crearVideojuego = async (videojuego) => {
  try {
    const response = await fetch(`${BACKEND_URL}/videojuegos/crear-nuevo`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        Nombre_videojuego: videojuego.nombre,
        Descripcion: videojuego.descripcion,
        Categoria: videojuego.categoria || 'Acción',
        Precio: parseFloat(videojuego.precio.replace('$', ''))
      }),
    });

    const data = await response.json();

    if (response.ok) {
      return {
        exito: true,
        mensaje: 'Videojuego creado exitosamente',
        id: data.id
      };
    } else {
      return {
        exito: false,
        mensaje: data.message || 'Error al crear videojuego'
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

// Actualizar videojuego
export const actualizarVideojuego = async (id, videojuego) => {
  try {
    const response = await fetch(`${BACKEND_URL}/videojuegos/actualizar/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        Nombre_videojuego: videojuego.nombre,
        Descripcion: videojuego.descripcion,
        Categoria: videojuego.categoria || 'Acción',
        Precio: parseFloat(videojuego.precio.replace('$', ''))
      }),
    });

    const data = await response.json();

    if (response.ok) {
      return {
        exito: true,
        mensaje: 'Videojuego actualizado exitosamente'
      };
    } else {
      return {
        exito: false,
        mensaje: data.message || 'Error al actualizar videojuego'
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

// Eliminar videojuego
export const eliminarVideojuego = async (id) => {
  try {
    const response = await fetch(`${BACKEND_URL}/videojuegos/eliminar/${id}`, {
      method: 'DELETE',
    });

    const data = await response.json();

    if (response.ok) {
      return {
        exito: true,
        mensaje: 'Videojuego eliminado exitosamente'
      };
    } else {
      return {
        exito: false,
        mensaje: data.message || 'Error al eliminar videojuego'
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