import React from 'react';
import { Link } from 'react-router-dom';
import { hacerLogin } from '../servicios/auth';
import '../assests/css/Login.css';

const Login = () => {
  // Función para manejar el login
  const handleLogin = async () => {
    // Obtener valores de los inputs directamente
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Mostrar loading
    const button = document.getElementById('loginButton');
    button.textContent = 'Iniciando sesión...';
    button.disabled = true;
    
    // Limpiar error anterior
    const errorDiv = document.getElementById('errorMessage');
    if (errorDiv) {
      errorDiv.style.display = 'none';
    }

    try {
      // Usar la función de login
      const resultado = await hacerLogin(email, password);
      
      if (resultado.exito) {
        // Mostrar mensaje de éxito
        const tipoUsuario = resultado.usuario.Tipo_usuario === 'admin' ? 'Administrador' : 'Cliente';
        window.alert(`¡Bienvenido ${resultado.usuario.Nombre}!\nHas ingresado como ${tipoUsuario}`);
        
        // Redirigir según el tipo de usuario
        window.location.href = resultado.redireccion;
      } else {
        // Mostrar error
        mostrarError(resultado.mensaje);
      }
    } catch (error) {
      mostrarError('Error de conexión');
    } finally {
      // Restaurar botón
      button.textContent = 'Iniciar Sesión';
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
          <h2 className="form-title">Iniciar Sesión</h2>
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

          <div className="options">
            <label><input type="checkbox" /> Recordarme</label>
            <a href="#" className="forgot-link">¿Olvidaste tu contraseña?</a>
          </div>

          <button 
            id="loginButton"
            className="login-button"
            onClick={handleLogin}
          >
            Iniciar Sesión
          </button>

          <div className="register">
            <Link to='/Register'>
              <p>¿No tienes cuenta? Crear cuenta nueva</p>
            </Link>
          </div>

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
  );
};

export default Login;
