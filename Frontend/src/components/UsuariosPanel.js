
import React, { useState, useEffect } from 'react';
import { obtenerUsuarios, crearUsuario, actualizarUsuario, eliminarUsuario } from '../servicios/usuarios';
import NuevoUsuarioModal from './NuevoUsuarioModal';
import '../assests/css/UsuariosPanel.css'; 

const UsuariosPanel = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [modalAbierto, setModalAbierto] = useState(false);
  const [usuarioEditando, setUsuarioEditando] = useState(null);
  const [cargando, setCargando] = useState(true);

  // Cargar usuarios al montar el componente
  useEffect(() => {
    cargarUsuarios();
  }, []);

  const cargarUsuarios = async () => {
    setCargando(true);
    const resultado = await obtenerUsuarios();
    
    if (resultado.exito) {
      setUsuarios(resultado.usuarios);
    } else {
      window.alert('Error al cargar usuarios: ' + resultado.mensaje);
    }
    setCargando(false);
  };

  const handleCrearUsuario = async (nuevoUsuario) => {
    const resultado = await crearUsuario(nuevoUsuario);
    
    if (resultado.exito) {
      window.alert('Usuario creado exitosamente!');
      cargarUsuarios(); // Recargar la lista
    } else {
      window.alert('Error al crear usuario: ' + resultado.mensaje);
    }
  };

  const handleEditarUsuario = (usuario) => {
    setUsuarioEditando(usuario);
    setModalAbierto(true);
  };

  const handleActualizarUsuario = async (usuarioActualizado) => {
    const resultado = await actualizarUsuario(usuarioEditando.Id_usuario, usuarioActualizado);
    
    if (resultado.exito) {
      window.alert('Usuario actualizado exitosamente!');
      cargarUsuarios(); // Recargar la lista
    } else {
      window.alert('Error al actualizar usuario: ' + resultado.mensaje);
    }
    setUsuarioEditando(null);
  };

  const handleEliminarUsuario = async (id) => {
    if (window.confirm('¿Estás seguro que quieres eliminar este usuario?')) {
      const resultado = await eliminarUsuario(id);
      
      if (resultado.exito) {
        window.alert('Usuario eliminado exitosamente!');
        cargarUsuarios(); // Recargar la lista
      } else {
        window.alert('Error al eliminar usuario: ' + resultado.mensaje);
      }
    }
  };

  const handleCerrarModal = () => {
    setModalAbierto(false);
    setUsuarioEditando(null);
  };

  const handleNuevoUsuario = () => {
    setUsuarioEditando(null);
    setModalAbierto(true);
  };

  return (
    <div className="usuarios-panel">
      <div className="main-header">
        <div>
            <h2>Gestión de Usuarios</h2>
            <p>Administra los usuarios registrados</p>
        </div>
        <button 
          className='new-product-button' 
          onClick={handleNuevoUsuario}
        >
          Nuevo Usuario
        </button>
      </div>
      
      {cargando ? (
        <div style={{ textAlign: 'center', padding: '20px' }}>
          <p>Cargando usuarios...</p>
        </div>
      ) : (
        <div className="usuarios-flex">
          {usuarios.map(user => (
            <div key={user.Id_usuario} className="user-card">
              <div className="avatar">👤</div>
              <div className="user-info">
                <strong>{user.Nombre}</strong>
                <p>{user.Email}</p>
                <small>Tipo: {user.Tipo_usuario}</small>
              </div>
              <div className="user-actions">
                <button 
                  className="edit-btn"
                  onClick={() => handleEditarUsuario(user)}
                >
                  ✏️ Editar
                </button>
                <button 
                  className="delete-btn"
                  onClick={() => handleEliminarUsuario(user.Id_usuario)}
                >
                  🗑 Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <NuevoUsuarioModal
        isOpen={modalAbierto}
        onClose={handleCerrarModal}
        onCrear={handleCrearUsuario}
        onEditar={handleActualizarUsuario}
        usuarioEditando={usuarioEditando}
      />
    </div>
  );
};

export default UsuariosPanel;
