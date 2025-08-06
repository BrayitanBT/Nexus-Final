import React, { useState, useEffect } from 'react';
import '../assests/css/NuevoProductoModal.css';

const NuevoUsuarioModal = ({ isOpen, onClose, onCrear, onEditar, usuarioEditando }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    password: '',
    tipo_usuario: 'cliente'
  });

  const isEditing = usuarioEditando !== null;

  useEffect(() => {
    if (isEditing && usuarioEditando) {
      setFormData({
        nombre: usuarioEditando.nombre,
        email: usuarioEditando.email,
        password: '', // No mostrar contraseña por seguridad
        tipo_usuario: usuarioEditando.tipo_usuario || 'cliente'
      });
    } else {
      setFormData({
        nombre: '',
        email: '',
        password: '',
        tipo_usuario: 'cliente'
      });
    }
  }, [isEditing, usuarioEditando]);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = () => {
    if (!formData.nombre || !formData.email || (!isEditing && !formData.password)) {
      window.alert('Por favor completa todos los campos obligatorios');
      return;
    }

    const usuario = {
      nombre: formData.nombre,
      email: formData.email,
      password: formData.password,
      tipo_usuario: formData.tipo_usuario
    };

    if (isEditing) {
      onEditar(usuario);
    } else {
      onCrear(usuario);
    }

    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <div className="modal-header">
          <h2>{isEditing ? 'Editar Usuario' : 'Crear Nuevo Usuario'}</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          <label htmlFor="nombre"><span>👤</span> Nombre</label>
          <input 
            type="text" 
            id="nombre" 
            placeholder="Escribe el nombre..." 
            value={formData.nombre}
            onChange={handleInputChange}
          />

          <label htmlFor="email"><span>✉️</span> Email</label>
          <input 
            type="email" 
            id="email" 
            placeholder="Escribe el email..."
            value={formData.email}
            onChange={handleInputChange}
          />

          <label htmlFor="password"><span>🔒</span> Contraseña {isEditing && '(dejar vacío para mantener)'}</label>
          <input 
            type="password" 
            id="password" 
            placeholder={isEditing ? "Dejar vacío para mantener" : "Escribe la contraseña"}
            value={formData.password}
            onChange={handleInputChange}
          />

          <label htmlFor="tipo_usuario"><span>👑</span> Tipo de Usuario</label>
          <select 
            id="tipo_usuario" 
            value={formData.tipo_usuario}
            onChange={handleInputChange}
          >
            <option value="cliente">Cliente</option>
            <option value="admin">Administrador</option>
          </select>
        </div>

        <div className="modal-footer">
          <button className="btn-crear" onClick={handleSubmit}>
            {isEditing ? 'Actualizar' : 'Crear'}
          </button>
          <button className="btn-cancelar" onClick={onClose}>Cancelar</button>
        </div>
      </div>
    </div>
  );
};

export default NuevoUsuarioModal; 