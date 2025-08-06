import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { hacerLogout, obtenerInfoUsuario } from '../servicios/auth';
//css
import '../assests/css/Header.css'

//imagenes
import Carrito from '../assests/img/carrito.png';
import User from '../assests/img/user.png';
import Logo from '../assests/img/logo.png';
import GameCard from './GameCard';
import { obtenerVideojuegos } from '../servicios/videojuegos';

const Header = () => {
    const [busqueda, setBusqueda] = React.useState('');
    const [resultado, setResultado] = React.useState(null);
    const [mostrarResultado, setMostrarResultado] = React.useState(false);
    // Buscar videojuego por nombre
    const handleBuscar = async (e) => {
        e.preventDefault();
        setMostrarResultado(false);
        setResultado(null);
        if (!busqueda.trim()) return;
        const res = await obtenerVideojuegos();
        if (res.exito) {
            const encontrado = res.videojuegos.find(v => v.Nombre_videojuego.toLowerCase() === busqueda.trim().toLowerCase());
            if (encontrado) {
                setResultado(encontrado);
                setMostrarResultado(true);
            } else {
                window.alert('No se encontró el videojuego.');
            }
        } else {
            window.alert('Error al buscar videojuegos.');
        }
    };
    const { getTotalItems } = useCart();
    const navigate = useNavigate();

    // Lógica para agregar al carrito desde el resultado de búsqueda
    const handleAgregarAlCarritoBusqueda = async (videojuegoId) => {
        const userInfo = obtenerInfoUsuario();
        if (!userInfo.logueado) {
            window.alert('No has iniciado sesión');
            return;
        }
        // Asumiendo que el usuario Bryan tiene ID 1
        const usuarioId = userInfo.id || 1;
        try {
            const { agregarAlCarrito } = await import('../servicios/carrito');
            const resultado = await agregarAlCarrito(usuarioId, videojuegoId);
            if (resultado.exito) {
                window.alert('✅ Producto agregado al carrito exitosamente');
            } else {
                window.alert('❌ Error al agregar al carrito: ' + resultado.mensaje);
            }
        } catch (error) {
            console.error('Error al agregar al carrito:', error);
            window.alert('❌ Error de conexión al agregar al carrito');
        }
    };

    // Función para manejar el logout
    const handleLogout = () => {
        const confirmar = window.confirm('¿Estás seguro que quieres cerrar sesión?');
        if (confirmar) {
            hacerLogout();
            window.alert('Sesión cerrada correctamente');
            window.location.href = '/';
        }
        closeUserMenu();
    };

    // Función para manejar clic en opciones del menú
    const handleMenuOptionClick = () => {
        closeUserMenu();
        console.log('Menú cerrado al hacer clic en opción');
    };

    // Función para mostrar/ocultar menú de usuario
    const toggleUserMenu = () => {
        const userMenu = document.getElementById('userMenu');
        if (userMenu) {
            userMenu.style.display = userMenu.style.display === 'block' ? 'none' : 'block';
        }
    };

    // Función para cerrar el menú cuando se hace clic fuera
    const closeUserMenu = () => {
        const userMenu = document.getElementById('userMenu');
        if (userMenu) {
            userMenu.style.display = 'none';
        }
    };

    // Agregar event listener para cerrar menú al hacer clic fuera
    React.useEffect(() => {
        const handleClickOutside = (event) => {
            const userContainer = document.querySelector('.user-container');
            const userMenu = document.getElementById('userMenu');
            
            if (userContainer && userMenu && !userContainer.contains(event.target)) {
                closeUserMenu();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    // Función para verificar si el usuario está logueado
    const estaLogueado = () => {
        const userInfo = obtenerInfoUsuario();
        return userInfo.logueado;
    };

    // Función para obtener información del usuario
    const obtenerInfo = () => {
        return obtenerInfoUsuario();
    };

    // Función para manejar click en el icono de usuario
    const handleUserClick = () => {
        if (estaLogueado()) {
            toggleUserMenu();
        } else {
            window.location.href = '/Login';
        }
    };

    // Función para navegar a sección específica
    const navegarASeccion = (seccion) => {
        // Si estamos en la página principal, hacer scroll a la sección
        if (window.location.pathname === '/') {
            const elemento = document.getElementById(seccion);
            if (elemento) {
                elemento.scrollIntoView({ behavior: 'smooth' });
            }
        } else {
            // Si no estamos en la página principal, navegar a ella con la sección
            navigate(`/#${seccion}`);
        }
    };

    return (
        <header className='header' style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 32px',
            height: '70px',
            gap: '0',
        }}>
            {/* Logo a la izquierda */}
            <div style={{ flex: '0 0 auto', display: 'flex', alignItems: 'center', height: '100%' }}>
                <Link to='/'>
                    <div className='logo-container-header' style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
                        <img className='logo' src={Logo} alt='logo' />
                    </div>
                </Link>
            </div>

            {/* Barra de búsqueda centrada */}
            <div style={{ minWidth: '220px', maxWidth: '500px', width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', flex: '1 1 340px', margin: '0 auto' }}>
                <form onSubmit={handleBuscar} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0',
                    width: '100%',
                    maxWidth: '320px',
                    justifyContent: 'center',
                    background: 'white',
                    borderRadius: '24px',
                    boxShadow: '0 2px 8px rgba(76,0,128,0.08)',
                    padding: '0 4px 0 10px',
                    height: '38px',
                    border: '1.5px solid #e0d7f7',
                    transition: 'box-shadow 0.2s, border 0.2s',
                    position: 'relative',
                }}>
                    <span style={{
                        color: '#764ba2',
                        fontSize: 18,
                        marginRight: 6,
                        display: 'flex',
                        alignItems: 'center',
                        opacity: 0.7
                    }}>
                        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                    </span>
                    <input
                        type='text'
                        placeholder='Buscar videojuego...'
                        value={busqueda}
                        onChange={e => setBusqueda(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '8px 8px',
                            border: 'none',
                            outline: 'none',
                            borderRadius: '24px',
                            fontSize: '15px',
                            background: 'transparent',
                            color: '#4b206a',
                            fontWeight: 500,
                            letterSpacing: '0.2px',
                        }}
                        onFocus={e => e.target.parentNode.style.boxShadow = '0 4px 12px rgba(76,0,128,0.13)'}
                        onBlur={e => e.target.parentNode.style.boxShadow = '0 2px 8px rgba(76,0,128,0.08)'}
                    />
                    <button type='submit' style={{
                        padding: '7px 18px',
                        borderRadius: '24px',
                        background: 'linear-gradient(90deg, #764ba2 0%, #667eea 100%)',
                        color: 'white',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '14px',
                        fontWeight: 600,
                        marginLeft: 6,
                        boxShadow: '0 2px 6px rgba(76,0,128,0.08)',
                        transition: 'background 0.2s, box-shadow 0.2s',
                        height: '28px',
                        display: 'flex',
                        alignItems: 'center',
                    }}
                        onMouseOver={e => e.target.style.background = 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)'}
                        onMouseOut={e => e.target.style.background = 'linear-gradient(90deg, #764ba2 0%, #667eea 100%)'}
                    >
                        Buscar
                    </button>
                </form>
            </div>

            {/* Resultado de búsqueda */}
            {mostrarResultado && resultado && (
                <div style={{
                    position: 'absolute',
                    top: '80px',
                    left: 0,
                    right: 0,
                    zIndex: 2000,
                    display: 'flex',
                    justifyContent: 'center',
                    background: 'rgba(26,6,36,0.85)',
                    padding: '40px 0',
                    minHeight: '100vh',
                    alignItems: 'flex-start',
                    backdropFilter: 'blur(2px)'
                }}>
                    <div style={{
                        background: 'white',
                        borderRadius: '18px',
                        boxShadow: '0 8px 32px rgba(76,0,128,0.18)',
                        padding: '32px 24px',
                        minWidth: '320px',
                        maxWidth: '90vw',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        position: 'relative'
                    }}>
                        <button onClick={() => setMostrarResultado(false)} style={{
                            position: 'absolute',
                            top: 12,
                            right: 12,
                            background: 'none',
                            border: 'none',
                            fontSize: 22,
                            color: '#764ba2',
                            cursor: 'pointer',
                            fontWeight: 'bold'
                        }}>&#10005;</button>
                        <GameCard videojuego={resultado} onAgregarAlCarrito={handleAgregarAlCarritoBusqueda} />
                    </div>
                </div>
            )}

            <div className='links-container-header' style={{ display: 'flex', justifyContent: 'center', flex: '0 0 auto', gap: '24px', marginLeft: '32px', marginRight: '32px' }}>
                <div 
                    className='link-container'
                    onClick={() => navegarASeccion('tienda')}
                    style={{ cursor: 'pointer' }}
                >
                    <p>Tienda</p>
                </div>
                <div 
                    className='link-container'
                    onClick={() => navegarASeccion('nexus-plus')}
                    style={{ cursor: 'pointer' }}
                >
                    <p>NEXUS+</p>
                </div>
            </div>

            <div className='icon-container-header' style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                {/* Carrito solo si está logueado */}
                {estaLogueado() && (
                    <Link to="/carrito">
                        <div className='icon-container' style={{ position: 'relative' }}>
                            <img className='icon-header' src={Carrito} alt='icono de carrito' />
                            {getTotalItems() > 0 && (
                                <span 
                                    style={{
                                        position: 'absolute',
                                        top: '-8px',
                                        right: '-8px',
                                        backgroundColor: '#ff4444',
                                        color: 'white',
                                        borderRadius: '50%',
                                        width: '20px',
                                        height: '20px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '12px',
                                        fontWeight: 'bold'
                                    }}
                                >
                                    {getTotalItems()}
                                </span>
                            )}
                        </div>
                    </Link>
                )}

                {/* Usuario */}
                <div className='user-container' style={{ position: 'relative' }}>
                    <div 
                        className='icon-container' 
                        onClick={handleUserClick}
                        style={{ cursor: 'pointer' }}
                    >
                        <img className='icon-header' src={User} alt='icono de usuario' />
                    </div>
                    {/* Menú desplegable del usuario */}
                    <div 
                        id="userMenu"
                        className='user-menu' 
                    >
                        {/* Mostrar información del usuario si está logueado */}
                        {estaLogueado() && (
                            <>
                                <div>
                                    Hola, {obtenerInfo().nombre}
                                </div>
                                {/* Mostrar opción de Panel Admin si es admin */}
                                {obtenerInfo().tipo === 'admin' && (
                                    <Link to="/Admin" style={{ textDecoration: 'none', color: 'inherit' }} onClick={handleMenuOptionClick}>
                                        <div>
                                            👑 Panel Admin
                                        </div>
                                    </Link>
                                )}
                                {/* Botón Ver Perfil */}
                                <Link to="/User" style={{ textDecoration: 'none', color: 'inherit' }} onClick={handleMenuOptionClick}>
                                    <div>
                                        👤 Ver Perfil
                                    </div>
                                </Link>
                                {/* Botón de logout */}
                                <div onClick={handleLogout}>
                                    🚪 Cerrar sesión
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;