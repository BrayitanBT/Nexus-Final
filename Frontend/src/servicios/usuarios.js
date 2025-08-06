// Servicio para manejo de usuarios - Nexus Games
const BACKEND_URL = 'http://localhost:5000/api';

// Obtener todos los usuarios
export const obtenerUsuarios = async () => {
  try {
    const response = await fetch(`${BACKEND_URL}/usuarios/obtener-todos`);
    const data = await response.json();
    
    if (response.ok) {
      return {
        exito: true,
        usuarios: data
      };
    } else {
      return {
        exito: false,
        mensaje: 'Error al obtener usuarios'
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

// Crear nuevo usuario
export const crearUsuario = async (usuario) => {
  try {
    const response = await fetch(`${BACKEND_URL}/usuarios/crear-nuevo`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        Nombre: usuario.nombre,
        Email: usuario.email,
        Contraseña: usuario.password,
        Tipo_usuario: usuario.tipo_usuario || 'cliente'
      }),
    });

    const data = await response.json();

    if (response.ok) {
      return {
        exito: true,
        mensaje: 'Usuario creado exitosamente',
        id: data.userId
      };
    } else {
      return {
        exito: false,
        mensaje: data.message || 'Error al crear usuario'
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

// Actualizar usuario
export const actualizarUsuario = async (id, usuario) => {
  try {
    const response = await fetch(`${BACKEND_URL}/usuarios/actualizar/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        Nombre: usuario.nombre,
        Email: usuario.email,
        Contraseña: usuario.password,
        Tipo_usuario: usuario.tipo_usuario
      }),
    });

    const data = await response.json();

    if (response.ok) {
      return {
        exito: true,
        mensaje: 'Usuario actualizado exitosamente'
      };
    } else {
      return {
        exito: false,
        mensaje: data.message || 'Error al actualizar usuario'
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

// Eliminar usuario
export const eliminarUsuario = async (id) => {
  try {
    const response = await fetch(`${BACKEND_URL}/usuarios/eliminar/${id}`, {
      method: 'DELETE',
    });

    const data = await response.json();

    if (response.ok) {
      return {
        exito: true,
        mensaje: 'Usuario eliminado exitosamente'
      };
    } else {
      return {
        exito: false,
        mensaje: data.message || 'Error al eliminar usuario'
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