import React from 'react'
import '../assests/css/Register.css'
import { Link } from 'react-router-dom'
import { hacerRegistro } from '../servicios/auth'

const Register = () => {
  // Función para manejar el registro
  const handleRegister = async () => {
    // Obtener valores de los inputs directamente
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Mostrar loading
    const button = document.getElementById('registerButton');
    button.textContent = 'Creando cuenta...';
    button.disabled = true;
    
    // Limpiar mensajes anteriores
    const errorDiv = document.getElementById('errorMessage');
    const successDiv = document.getElementById('successMessage');
    if (errorDiv) {
      errorDiv.style.display = 'none';
    }
    if (successDiv) {
      successDiv.style.display = 'none';
    }

    try {
      // Usar la función de registro
      const resultado = await hacerRegistro(nombre, email, password);
      
      if (resultado.exito) {
        // Mostrar mensaje de éxito
        mostrarExito('¡Cuenta creada exitosamente! Ahora puedes iniciar sesión.');
        
        // Limpiar formulario
        document.getElementById('nombre').value = '';
        document.getElementById('email').value = '';
        document.getElementById('password').value = '';
        
        // Redirigir al login después de 2 segundos
        setTimeout(() => {
          window.location.href = '/Login';
        }, 2000);
      } else {
        // Mostrar error
        mostrarError(resultado.mensaje);
      }
    } catch (error) {
      mostrarError('Error de conexión');
    } finally {
      // Restaurar botón
      button.textContent = 'Crear Cuenta';
      button.disabled = false;
    }
  };

  // Función para mostrar errores
  const mostrarError = (mensaje) => {
    const errorDiv = document.getElementById('errorMessage');
    if (errorDiv) {
      errorDiv.textContent = mensaje;
      errorDiv.style.display = 'block';
    }
  };

  // Función para mostrar éxito
  const mostrarExito = (mensaje) => {
    const successDiv = document.getElementById('successMessage');
    if (successDiv) {
      successDiv.textContent = mensaje;
      successDiv.style.display = 'block';
    }
  };

  return (
    <div className="login-container">
      <header className="login-header">
        <a href="/" className="back-link">← Volver al Inicio</a>
        <div className="logo-container">
          <div className="logo-icon">⚡</div>
          <h1 className="logo-text">NEXUS GAMES</h1>
        </div>
        <p className="subtitle">Tu plataforma gaming preferida</p>
      </header>

      <main className="login-form-container">
        <div className="login-form">
          <h2 className="form-title">Registrate</h2>
          <p className="form-subtitle">Accede a tu biblioteca gaming</p>

          {/* Mensaje de error */}
          <div 
            id="errorMessage" 
            style={{
              backgroundColor: '#ffebee',
              color: '#c62828',
              padding: '10px',
              borderRadius: '5px',
              marginBottom: '15px',
              textAlign: 'center',
              display: 'none'
            }}
          >
          </div>

          {/* Mensaje de éxito */}
          <div 
            id="successMessage" 
            style={{
              backgroundColor: '#e8f5e8',
              color: '#2e7d32',
              padding: '10px',
              borderRadius: '5px',
              marginBottom: '15px',
              textAlign: 'center',
              display: 'none'
            }}
          >
          </div>

          <div className="input-group">
            <span className="input-icon">👤</span>
            <input 
              id="nombre"
              type="text" 
              placeholder="Nombre"
              required
            />
          </div>

          <div className="input-group">
            <span className="input-icon">✉</span>
            <input 
              id="email"
              type="email" 
              placeholder="Email"
              required
            />
          </div>

          <div className="input-group">
            <span className="input-icon">🔒</span>
            <input 
              id="password"
              type="password" 
              placeholder="Contraseña"
              required
            />
            <span className="eye-icon">👁</span>
          </div>

          <button 
            id="registerButton"
            className="login-button"
            onClick={handleRegister}
          >
            Crear Cuenta
          </button>

          <Link to='/Login'>
            <div className="register">
              <p className="register-link">¿Ya tienes cuenta? Iniciar Sesión</p>
            </div>
          </Link>

          <div className="separator">
            <hr /><span>O continúa con</span><hr />
          </div>

          <div className="social-buttons">
            <button className="social-btn">Google</button>
            <button className="social-btn">Steam</button>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Register
