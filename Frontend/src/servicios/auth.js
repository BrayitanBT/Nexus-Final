// Archivo de autenticación - Nexus Games
// Todas las funciones de usuario en un solo lugar

// URL del backend
const BACKEND_URL = 'http://localhost:5000/api';

// Verificar si hay un usuario guardado en localStorage
const getCurrentUser = () => {
  try {
    const savedUser = localStorage.getItem('usuario');
    return savedUser ? JSON.parse(savedUser) : null;
  } catch (error) {
    console.error('Error al obtener usuario:', error);
    return null;
  }
};

// Guardar usuario en localStorage
const saveUser = (user) => {
  try {
    localStorage.setItem('usuario', JSON.stringify(user));
    return true;
  } catch (error) {
    console.error('Error al guardar usuario:', error);
    return false;
  }
};

// Eliminar usuario de localStorage
const removeUser = () => {
  try {
    localStorage.removeItem('usuario');
    return true;
  } catch (error) {
    console.error('Error al eliminar usuario:', error);
    return false;
  }
};

// Función para hacer login
export const hacerLogin = async (email, password) => {
  try {
    // Validar que los campos no estén vacíos
    if (!email || !password) {
      return {
        exito: false,
        mensaje: 'Email y contraseña son requeridos'
      };
    }

    // Hacer petición al backend
    const response = await fetch(`${BACKEND_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (data.success) {
      // Guardar usuario en localStorage
      saveUser(data.user);
      
      return {
        exito: true,
        mensaje: data.message,
        usuario: data.user,
        redireccion: data.redirectTo
      };
    } else {
      return {
        exito: false,
        mensaje: data.message || 'Credenciales incorrectas'
      };
    }
  } catch (error) {
    console.error('Error en login:', error);
    return {
      exito: false,
      mensaje: 'Error de conexión. Verifica que el servidor esté corriendo.'
    };
  }
};

// Función para hacer registro
export const hacerRegistro = async (nombre, apellido, email, password) => {
  try {
    // Validar que los campos no estén vacíos
    if (!nombre || !apellido || !email || !password) {
      return {
        exito: false,
        mensaje: 'Nombre, apellido, email y contraseña son requeridos'
      };
    }

    // Hacer petición al backend
    const response = await fetch(`${BACKEND_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ nombre, apellido, email, password }),
    });

    const data = await response.json();

    if (data.success) {
      return {
        exito: true,
        mensaje: data.message
      };
    } else {
      return {
        exito: false,
        mensaje: data.message || 'Error al registrar usuario'
      };
    }
  } catch (error) {
    console.error('Error en registro:', error);
    return {
      exito: false,
      mensaje: 'Error de conexión. Verifica que el servidor esté corriendo.'
    };
  }
};

// Función para hacer logout
export const hacerLogout = () => {
  removeUser();
  return {
    exito: true,
    mensaje: 'Sesión cerrada correctamente'
  };
};

// Verificar si el usuario está autenticado
export const estaLogueado = () => {
  const user = getCurrentUser();
  return user !== null;
};

// Verificar si el usuario es administrador
export const esAdmin = () => {
  const user = getCurrentUser();
  return user && user.Tipo === 'admin';
};

// Obtener nombre del usuario
export const obtenerNombreUsuario = () => {
  const user = getCurrentUser();
  return user ? user.Nombre : '';
};

// Obtener tipo de usuario
export const obtenerTipoUsuario = () => {
  const user = getCurrentUser();
  return user ? user.Tipo : '';
};

// Obtener la ruta de redirección según el tipo de usuario
export const obtenerRutaRedireccion = (userType) => {
  switch (userType) {
    case 'admin':
      return '/Admin';
    case 'usuario':
      return '/User';
    default:
      return '/User';
  }
};

// Verificar si el usuario puede acceder a una ruta específica
export const puedeAcceder = (route) => {
  switch (route) {
    case '/Admin':
      return esAdmin();
    case '/carrito':
      return estaLogueado();
    default:
      return true;
  }
};

// Obtener información completa del usuario
export const obtenerInfoUsuario = () => {
  const user = getCurrentUser();
  if (!user) {
    return {
      logueado: false,
      nombre: '',
      tipo: '',
      id: null
    };
  }
  
  return {
    logueado: true,
    nombre: user.Nombre,
    tipo: user.Tipo,
    id: user.Id_usuario
  };
}; 