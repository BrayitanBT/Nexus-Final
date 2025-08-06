import React, { useState, useEffect } from 'react';
import CardsContainer from '../components/CardContainer';
import NuevoProductoModal from './NuevoProductoModal';
import UsuariosPanel from './UsuariosPanel';
import FacturasPanel from './FacturasPanel';
import { obtenerVideojuegos, crearVideojuego, actualizarVideojuego, eliminarVideojuego } from '../servicios/videojuegos';
import '../assests/css/AdminPanel.css';

const AdminPanel = () => {
  const [modalAbierto, setModalAbierto] = useState(false);
  const [vistaActiva, setVistaActiva] = useState('productos');
  const [productos, setProductos] = useState([]);
  const [productoEditando, setProductoEditando] = useState(null);
  const [cargando, setCargando] = useState(true);

  // Cargar videojuegos al montar el componente
  useEffect(() => {
    cargarVideojuegos();
  }, []);

  const cargarVideojuegos = async () => {
    setCargando(true);
    const resultado = await obtenerVideojuegos();
    
    if (resultado.exito) {
      // Convertir los datos de la BD al formato que espera el componente
      const videojuegosFormateados = resultado.videojuegos.map(vj => ({
        id: vj.Id_videojuego,
        nombre: vj.Nombre_videojuego,
        descripcion: vj.Descripcion,
        precio: `$${vj.Precio}`,
        categoria: vj.Categoria
      }));
      setProductos(videojuegosFormateados);
    } else {
      window.alert('Error al cargar videojuegos: ' + resultado.mensaje);
    }
    setCargando(false);
  };

  const handleCrearProducto = async (nuevoProducto) => {
    const resultado = await crearVideojuego(nuevoProducto);
    
    if (resultado.exito) {
      window.alert('Producto creado exitosamente!');
      cargarVideojuegos(); // Recargar la lista
    } else {
      window.alert('Error al crear producto: ' + resultado.mensaje);
    }
  };

  const handleEditarProducto = (index) => {
    setProductoEditando({ ...productos[index], index });
    setModalAbierto(true);
  };

  const handleActualizarProducto = async (productoActualizado) => {
    const productoOriginal = productos[productoEditando.index];
    const resultado = await actualizarVideojuego(productoOriginal.id, productoActualizado);
    
    if (resultado.exito) {
      window.alert('Producto actualizado exitosamente!');
      cargarVideojuegos(); // Recargar la lista
    } else {
      window.alert('Error al actualizar producto: ' + resultado.mensaje);
    }
    setProductoEditando(null);
  };

  const handleEliminarProducto = async (index) => {
    const producto = productos[index];
    const resultado = await eliminarVideojuego(producto.id);
    
    if (resultado.exito) {
      window.alert('Producto eliminado exitosamente!');
      cargarVideojuegos(); // Recargar la lista
    } else {
      window.alert('Error al eliminar producto: ' + resultado.mensaje);
    }
  };

  const handleCerrarModal = () => {
    setModalAbierto(false);
    setProductoEditando(null);
  };

  const handleNuevoProducto = () => {
    setProductoEditando(null);
    setModalAbierto(true);
  };

  return (
    <div className="admin-panel">
      <header className="header-admin">
        <h1>🎮 Panel de Administración</h1>
        <p>Bienvenido al sistema de administración. Gestiona productos y usuarios desde aquí.</p>
      </header>

      <nav className="nav-admin">
        <button 
          className={`tab ${vistaActiva === 'productos' ? 'active' : ''}`} 
          onClick={() => setVistaActiva('productos')}
        >
          🟣 Productos
        </button>
        <button 
          className={`tab ${vistaActiva === 'usuarios' ? 'active' : ''}`} 
          onClick={() => setVistaActiva('usuarios')}
        >
          👤 Usuarios
        </button>
        <button 
          className={`tab ${vistaActiva === 'facturas' ? 'active' : ''}`} 
          onClick={() => setVistaActiva('facturas')}
        >
          📄 Facturas
        </button>
      </nav>

      <main className="main-admin">
        {vistaActiva === 'productos' && (
          <>
            <div className="main-header">
              <div>
                <h2>Gestión de Productos</h2>
                <p>Administra el catálogo de productos</p>
              </div>
              <button 
                className='new-product-button' 
                onClick={handleNuevoProducto}
              >
                Nuevo Producto
              </button>
            </div>
            {cargando ? (
              <div style={{ textAlign: 'center', padding: '20px' }}>
                <p>Cargando videojuegos...</p>
              </div>
            ) : (
              <CardsContainer 
                productos={productos}
                onEliminar={handleEliminarProducto}
                onEditar={handleEditarProducto}
              />
            )}
          </>
        )}

        {vistaActiva === 'usuarios' && (
          <>
            <UsuariosPanel />
          </>
        )}
        {vistaActiva === 'facturas' && (
          <>
            <FacturasPanel />
          </>
        )}
      </main>

      <div>
        <NuevoProductoModal
          isOpen={modalAbierto}
          onClose={handleCerrarModal}
          onCrear={handleCrearProducto}
          onEditar={handleActualizarProducto}
          productoEditando={productoEditando}
        />
      </div>
     
    </div>
  );
};

export default AdminPanel;
