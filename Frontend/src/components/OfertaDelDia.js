import React from 'react';
import '../assests/css/OfertaDelDia.css';
import { useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { obtenerInfoUsuario } from '../servicios/auth';
import { agregarAlCarrito } from '../servicios/carrito';

function OfertaDelDia() {
    const { addToCart } = useCart();

    useEffect(() => {
        const hash = window.location.hash;
        if (hash) {
            const element = document.querySelector(hash);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }, []);

    const handleAddToCart = async () => {
        // Verificar si el usuario está logueado
        const userInfo = obtenerInfoUsuario();
        
        if (!userInfo.logueado) {
            const confirmar = window.confirm('Debes iniciar sesión para agregar productos al carrito. ¿Deseas ir a la página de login?');
            if (confirmar) {
                window.location.href = '/Login';
            }
            return;
        }
        
        // Si está logueado, agregar al carrito del servidor
        try {
            // Asumiendo que el usuario Bryan tiene ID 1 (según la BD)
            const usuarioId = userInfo.nombre === 'Bryan' ? 1 : 1; // Por ahora hardcodeado
            // Usando ID 13 para Assassin's Creed Odyssey (según la BD)
            const resultado = await agregarAlCarrito(usuarioId, 13, 1);
            
            if (resultado.exito) {
                alert('¡Assassin\'s Creed Odyssey agregado al carrito!');
            } else {
                alert('Error al agregar al carrito: ' + resultado.mensaje);
            }
        } catch (error) {
            console.error('Error al agregar al carrito:', error);
            alert('Error al agregar al carrito. Inténtalo de nuevo.');
        }
    };

    return (
        <div className="oferta-container">
            <h2 className="oferta-titulo" id='Tienda'>Tienda Nexus</h2>
            <p className="oferta-subtitulo">Descubre ofertas increíbles y promociones exclusivas</p>

            <div className="oferta-etiqueta">
                <span className="oferta-icono">🕒</span>
                <span>Oferta del Día</span>
                <span className="oferta-limited">Tiempo Limitado</span>
            </div>

            <div className="oferta-card">
                <div className="oferta-img" />
                <div className="oferta-info">
                    <span className="oferta-descuento">-67% DESCUENTO</span>
                    <h3>Assassin's Creed Odyssey</h3>
                    <p>
                        Embárcate en una odisea para forjar tu camino y convertirte en un héroe griego legendario.
                        Tus decisiones importan en esta aventura épica.
                    </p>
                    <div className="oferta-precio">
                        <span className="precio-final">$19.99</span>
                        <span className="precio-original">$59.99</span>
                    </div>
                    <button className="oferta-boton" onClick={handleAddToCart}>
                        Agregar al Carrito
                    </button>
                </div>
            </div>
        </div>
    );
}

export default OfertaDelDia;
