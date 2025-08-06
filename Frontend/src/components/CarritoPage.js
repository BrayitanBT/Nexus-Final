import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { obtenerCarrito, removerDelCarrito, actualizarCantidad, procesarCompra } from '../servicios/carrito';
import { obtenerInfoUsuario } from '../servicios/auth';
import '../assests/css/CarritoPage.css';

const CarritoPage = () => {
  const [carritoItems, setCarritoItems] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [procesandoCompra, setProcesandoCompra] = useState(false);
  const { cartItems, removeFromCart, updateQuantity, clearCart, getTotalPrice } = useCart();

  // Obtener información del usuario logueado
  const userInfo = obtenerInfoUsuario();

  useEffect(() => {
    if (userInfo.logueado) {
      cargarCarrito();
    }
  }, [userInfo.logueado]);

  const cargarCarrito = async () => {
    setCargando(true);
    // Usar el ID real del usuario logueado
    const usuarioId = userInfo.id;
    console.log('🔍 DEBUG: Cargando carrito para usuario ID:', usuarioId);
    
    const resultado = await obtenerCarrito(usuarioId);
    
    if (resultado.exito) {
      console.log('✅ Carrito cargado:', resultado.carrito);
      setCarritoItems(resultado.carrito);
    } else {
      console.error('❌ Error al cargar carrito:', resultado.mensaje);
    }
    setCargando(false);
  };

  // Calcular total
  const total = carritoItems.reduce((acc, item) => {
    const precioNumerico = parseFloat(item.Precio_unitario || item.Precio);
    return acc + precioNumerico * item.Cantidad;
  }, 0);

  const handleRemoverItem = async (facturaId, videojuegoId) => {
    const resultado = await removerDelCarrito(facturaId, videojuegoId);
    if (resultado.exito) {
      window.alert('Producto removido del carrito');
      cargarCarrito(); // Recargar carrito
    } else {
      window.alert('Error al remover producto: ' + resultado.mensaje);
    }
  };

  const handleActualizarCantidad = async (facturaId, videojuegoId, nuevaCantidad) => {
    if (nuevaCantidad <= 0) {
      handleRemoverItem(facturaId, videojuegoId);
      return;
    }
    
    const resultado = await actualizarCantidad(facturaId, videojuegoId, nuevaCantidad);
    if (resultado.exito) {
      cargarCarrito(); // Recargar carrito
    } else {
      window.alert('Error al actualizar cantidad: ' + resultado.mensaje);
    }
  };

  const handleProcesarCompra = async (e) => {
    e.preventDefault();
    if (carritoItems.length === 0) {
      window.alert('El carrito está vacío');
      return;
    }

    setProcesandoCompra(true);
    const facturaId = carritoItems[0]?.Id_factura;
    const metodoPago = 'Tarjeta de Crédito'; // Por simplicidad
    
    const resultado = await procesarCompra(facturaId, metodoPago, total);
    
    if (resultado.exito) {
      window.alert('✅ ¡Compra realizada con éxito!');
      setCarritoItems([]); // Limpiar carrito
      clearCart(); // Limpiar también el carrito local
    } else {
      window.alert('Error al procesar compra: ' + resultado.mensaje);
    }
    setProcesandoCompra(false);
  };

  // Función para mostrar el carrito local cuando no hay usuario logueado
  const mostrarCarritoLocal = () => {
    if (cartItems.length === 0) {
      return (
        <div className="estado-carrito">
          <div className="carrito-vacio">
            <span className="icono-vacio">🛒</span>
            <h3>Tu carrito está vacío</h3>
            <p>Agrega algunos productos para comenzar a comprar</p>
            <button 
              className="btn-continuar-comprando"
              onClick={() => window.location.href = '/'}
            >
              🛍️ Continuar comprando
            </button>
          </div>
        </div>
      );
    }

    return (
      <>
        <div className="carrito-contenido">
          <div className="carrito-lista">
            {cartItems.map((item) => (
              <div key={item.id} className="carrito-item">
                <div className="item-imagen">
                  <div className="placeholder-imagen">🎮</div>
                </div>
                <div className="item-info">
                  <h3>{item.titulo}</h3>
                  <div className="item-precio">
                    <span className="precio-unitario">{item.precioNuevo}</span>
                  </div>
                  <div className="cantidad-controls">
                    <button 
                      className="btn-cantidad"
                      onClick={() => updateQuantity(item.id, (item.cantidad || 1) - 1)}
                    >
                      ➖
                    </button>
                    <span className="cantidad-display">{item.cantidad || 1}</span>
                    <button 
                      className="btn-cantidad"
                      onClick={() => updateQuantity(item.id, (item.cantidad || 1) + 1)}
                    >
                      ➕
                    </button>
                  </div>
                  <button 
                    className="btn-remover"
                    onClick={() => removeFromCart(item.id)}
                  >
                    🗑️ Quitar
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="carrito-resumen">
            <div className="resumen-header">
              <h3>📋 Resumen de Compra</h3>
              <span className="items-count">{cartItems.length} {cartItems.length === 1 ? 'producto' : 'productos'}</span>
            </div>
            
            <div className="resumen-items">
              {cartItems.map((item) => (
                <div key={`resumen-${item.id}`} className="resumen-item">
                  <span className="item-nombre">{item.titulo}</span>
                  <span className="item-cantidad">x{item.cantidad || 1}</span>
                  <span className="item-precio">{item.precioNuevo}</span>
                </div>
              ))}
            </div>
            
            <div className="resumen-total">
              <span>Total:</span>
              <span className="total-precio">${getTotalPrice().toFixed(2)}</span>
            </div>
          </div>
        </div>
      </>
    );
  };

  if (!userInfo.logueado) {
    return (
      <div className="carrito-page">
        <div className="carrito-header">
          <button 
            className="btn-regresar"
            onClick={() => window.history.back()}
          >
            ← Regresar
          </button>
          <h2>🛒 Carrito</h2>
        </div>
        {mostrarCarritoLocal()}
      </div>
    );
  }

  return (
    <div className="carrito-page">
      <div className="carrito-header">
        <button 
          className="btn-regresar"
          onClick={() => window.history.back()}
        >
          ← Regresar
        </button>
        <h2>🛒 Carrito</h2>
      </div>
      
      {cargando ? (
        <div className="estado-carrito">
          <div className="loading-spinner"></div>
          <p>Cargando carrito...</p>
        </div>
      ) : carritoItems.length === 0 ? (
        <div className="estado-carrito">
          <div className="carrito-vacio">
            <span className="icono-vacio">🛒</span>
            <h3>Tu carrito está vacío</h3>
            <p>Agrega algunos productos para comenzar a comprar</p>
            <button 
              className="btn-continuar-comprando"
              onClick={() => window.location.href = '/'}
            >
              🛍️ Continuar comprando
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="carrito-contenido">
            <div className="carrito-lista">
              {carritoItems.map((item) => (
                <div key={`${item.Id_factura}-${item.Id_videojuego}`} className="carrito-item">
                  <div className="item-imagen">
                    <div className="placeholder-imagen">🎮</div>
                  </div>
                  <div className="item-info">
                    <h3>{item.Nombre_videojuego}</h3>
                    <div className="item-precio">
                      <span className="precio-unitario">${item.Precio_unitario || item.Precio}</span>
                      <span className="precio-total">Total: ${((parseFloat(item.Precio_unitario || item.Precio)) * item.Cantidad).toFixed(2)}</span>
                    </div>
                    <div className="cantidad-controls">
                      <button 
                        className="btn-cantidad"
                        onClick={() => handleActualizarCantidad(item.Id_factura, item.Id_videojuego, item.Cantidad - 1)}
                      >
                        ➖
                      </button>
                      <span className="cantidad-display">{item.Cantidad}</span>
                      <button 
                        className="btn-cantidad"
                        onClick={() => handleActualizarCantidad(item.Id_factura, item.Id_videojuego, item.Cantidad + 1)}
                      >
                        ➕
                      </button>
                    </div>
                    <button 
                      className="btn-remover"
                      onClick={() => handleRemoverItem(item.Id_factura, item.Id_videojuego)}
                    >
                      🗑️ Quitar
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Resumen y Formulario de Pago */}
            <div className="carrito-resumen">
              <div className="resumen-header">
                <h3>📋 Resumen de Compra</h3>
                <span className="items-count">{carritoItems.length} {carritoItems.length === 1 ? 'producto' : 'productos'}</span>
              </div>
              
              <div className="resumen-items">
                {carritoItems.map((item) => (
                  <div key={`resumen-${item.Id_factura}-${item.Id_videojuego}`} className="resumen-item">
                    <span className="item-nombre">{item.Nombre_videojuego}</span>
                    <span className="item-cantidad">x{item.Cantidad}</span>
                    <span className="item-precio">${((parseFloat(item.Precio_unitario || item.Precio)) * item.Cantidad).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              
              <div className="resumen-total">
                <span>Total:</span>
                <span className="total-precio">${total.toFixed(2)}</span>
              </div>
            </div>

            <div className="formulario-pago">
              <h3>💳 Información de Pago</h3>
              <form onSubmit={handleProcesarCompra}>
                <div className="form-row">
                  <div>
                    <label>Nombre en la tarjeta:</label>
                    <input type="text" placeholder="Juan Pérez" required />
                  </div>
                  <div>
                    <label>Número de tarjeta:</label>
                    <input type="text" placeholder="1234 5678 9012 3456" maxLength="19" required />
                  </div>
                </div>
                <div className="form-row">
                  <div>
                    <label>Fecha de expiración:</label>
                    <input type="month" required />
                  </div>
                  <div>
                    <label>Código CVV:</label>
                    <input type="text" placeholder="123" maxLength="3" required />
                  </div>
                </div>
                <button type="submit" disabled={procesandoCompra} className="btn-pagar">
                  {procesandoCompra ? '⏳ Procesando...' : '💳 Pagar $' + total.toFixed(2)}
                </button>
              </form>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CarritoPage;