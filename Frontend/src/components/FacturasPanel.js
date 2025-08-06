import React, { useState, useEffect } from 'react';
import { obtenerTodasFacturas, obtenerDetallesFactura } from '../servicios/facturas';
import '../assests/css/FacturasPanel.css';

const FacturasPanel = () => {
  const [facturas, setFacturas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [facturaSeleccionada, setFacturaSeleccionada] = useState(null);
  const [detallesFactura, setDetallesFactura] = useState([]);
  const [mostrarModal, setMostrarModal] = useState(false);
  // Helper function to format date
  const formatearFecha = (fecha) => {
    return new Date(fecha).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Helper function to get estado color
  const obtenerEstadoColor = (estado) => {
    switch (estado) {
      case 'pendiente':
        return 'estado-pendiente';
      case 'pagado':
        return 'estado-pagado';
      default:
        return 'estado-default';
    }
  };
  // Eliminar filtro, solo mostrar todas las facturas

  useEffect(() => {
    cargarFacturas();
  }, []);

  const cargarFacturas = async () => {
    setCargando(true);
    const resultado = await obtenerTodasFacturas();
    if (resultado.exito) {
      setFacturas(resultado.facturas);
    } else {
      console.error('Error al cargar facturas:', resultado.mensaje);
    }
    setCargando(false);
  };

  const handleVerDetalles = async (facturaId) => {
    const resultado = await obtenerDetallesFactura(facturaId);
    if (resultado.exito) {
      setFacturaSeleccionada(facturas.find(f => f.Id_factura === facturaId));
      setDetallesFactura(resultado.detalles);
      setMostrarModal(true);
    } else {
      window.alert('Error al cargar detalles: ' + resultado.mensaje);
    }
  };

  const handleEliminarFactura = async (facturaId) => {
    if (window.confirm('¿Seguro que deseas eliminar esta factura?')) {
      const { eliminarFactura } = await import('../servicios/facturas');
      const res = await eliminarFactura(facturaId);
      if (res.exito) {
        window.alert('Factura eliminada exitosamente');
        cargarFacturas();
      } else {
        window.alert('Error al eliminar: ' + res.mensaje);
      }
    }
  };

    return (
      <div className="facturas-panel">
        <div className="main-header">
          <div>
            <h2>📄 Gestión de Facturas</h2>
            <p>Administra todas las facturas del sistema</p>
          </div>
        </div>
        {cargando ? (
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <p>Cargando facturas...</p>
          </div>
        ) : facturas.length === 0 ? (
          <p>No hay facturas para mostrar.</p>
        ) : (
          <div className="facturas-lista">
            {facturas.map((factura) => (
              <div key={factura.Id_factura} className="factura-card">
                <div className="factura-header">
                  <h3>Factura #{factura.Id_factura}</h3>
                  <span className={`estado ${obtenerEstadoColor(factura.Estado)}`}>
                    {factura.Estado.toUpperCase()}
                  </span>
                </div>
                <div className="factura-info">
                  <p><strong>Cliente:</strong> {factura.Nombre_usuario}</p>
                  <p><strong>Email:</strong> {factura.Email}</p>
                  <p><strong>Fecha:</strong> {formatearFecha(factura.Fecha)}</p>
                  {factura.Tipo_pago && (
                    <p><strong>Método de pago:</strong> {factura.Tipo_pago}</p>
                  )}
                  {factura.Cantidad_pago && (
                    <p><strong>Total pagado:</strong> ${factura.Cantidad_pago}</p>
                  )}
                </div>
                <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                  <button 
                    className="btn-detalles"
                    onClick={() => handleVerDetalles(factura.Id_factura)}
                  >
                    👁️ Ver Detalles
                  </button>
                  <button 
                    className="btn-eliminar"
                    style={{ background: 'linear-gradient(135deg, #ff4444 0%, #ff8888 100%)', color: 'white', border: 'none', borderRadius: '8px', padding: '8px 18px', cursor: 'pointer', fontWeight: '500' }}
                    onClick={() => handleEliminarFactura(factura.Id_factura)}
                  >
                    🗑️ Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
        {/* Modal de detalles con diseño mejorado */}
        {mostrarModal && facturaSeleccionada && (
          <div className="modal-overlay" onClick={() => setMostrarModal(false)} style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            background: 'rgba(0,0,0,0.35)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            animation: 'fadeIn 0.3s'
          }}>
            <div className="modal-detalles" onClick={e => e.stopPropagation()} style={{
              background: 'white',
              padding: 32,
              borderRadius: 16,
              boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
              maxWidth: 420,
              width: '100%',
              position: 'relative',
              animation: 'slideUp 0.3s'
            }}>
              <button onClick={() => setMostrarModal(false)} style={{
                position: 'absolute',
                top: 16,
                right: 16,
                background: 'none',
                border: 'none',
                fontSize: 22,
                cursor: 'pointer',
                color: '#888'
              }} title="Cerrar">✖</button>
              <h2 style={{ marginBottom: 8, color: '#4B4B7A' }}>Factura #{facturaSeleccionada.Id_factura}</h2>
              <div style={{ marginBottom: 12 }}>
                <span style={{ fontWeight: 500, color: '#555' }}>Cliente:</span> {facturaSeleccionada.Nombre_usuario}<br />
                <span style={{ fontWeight: 500, color: '#555' }}>Email:</span> {facturaSeleccionada.Email}<br />
                <span style={{ fontWeight: 500, color: '#555' }}>Fecha:</span> {formatearFecha(facturaSeleccionada.Fecha)}<br />
                <span style={{ fontWeight: 500, color: '#555' }}>Método de pago:</span> {facturaSeleccionada.Tipo_pago}<br />
                <span style={{ fontWeight: 500, color: '#555' }}>Total pagado:</span> <span style={{ color: '#4B4B7A', fontWeight: 700 }}>${facturaSeleccionada.Cantidad_pago}</span>
              </div>
              <hr style={{ margin: '16px 0' }} />
              <h4 style={{ color: '#4B4B7A', marginBottom: 8 }}>Productos</h4>
              <ul style={{ paddingLeft: 18, marginBottom: 0 }}>
                {detallesFactura.map((item, idx) => (
                  <li key={idx} style={{ marginBottom: 6, color: '#333' }}>
                    <span style={{ fontWeight: 500 }}>{item.Nombre_producto}</span> <span style={{ color: '#888' }}>x{item.Cantidad}</span> <span style={{ color: '#4B4B7A', fontWeight: 500 }}>${item.Precio}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    );
}

export default FacturasPanel;