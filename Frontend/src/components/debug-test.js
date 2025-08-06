// Debug script para frontend
console.log('🔍 DEBUG Frontend: Verificando autenticación...');

// Simular obtener información del usuario
const getCurrentUser = () => {
  try {
    const savedUser = localStorage.getItem('usuario');
    return savedUser ? JSON.parse(savedUser) : null;
  } catch (error) {
    console.error('Error al obtener usuario:', error);
    return null;
  }
};

const obtenerInfoUsuario = () => {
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

// Probar la función
const userInfo = obtenerInfoUsuario();
console.log('👤 Información del usuario:', userInfo);

// Verificar localStorage
console.log('📦 localStorage usuario:', localStorage.getItem('usuario'));

// Simular agregar al carrito
const simularAgregarAlCarrito = async () => {
  if (!userInfo.logueado) {
    console.log('❌ Usuario no logueado');
    return;
  }

  console.log('🛒 Simulando agregar al carrito...');
  console.log('Usuario ID:', userInfo.id);
  console.log('Videojuego ID:', 1);

  try {
    const response = await fetch('http://localhost:5000/api/carrito/agregar', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        usuarioId: userInfo.id,
        videojuegoId: 1,
        cantidad: 1
      }),
    });

    const data = await response.json();
    console.log('✅ Respuesta del servidor:', data);
  } catch (error) {
    console.error('❌ Error en la petición:', error);
  }
};

// Ejecutar si hay usuario logueado
if (userInfo.logueado) {
  simularAgregarAlCarrito();
} else {
  console.log('⚠️ No hay usuario logueado. Haz login primero.');
} 