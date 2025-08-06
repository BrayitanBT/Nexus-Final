import React, { useState, useEffect } from 'react';
import '../assests/css/NuevoProductoModal.css';

const NuevoProductoModal = ({ isOpen, onClose, onCrear, onEditar, productoEditando }) => {
  const [formData, setFormData] = useState({
    titulo: '',
    descripcion: '',
    precio: '',
    categoria: 'Acción'
  });

  const isEditing = productoEditando !== null;

  useEffect(() => {
    if (isEditing && productoEditando) {
      setFormData({
        titulo: productoEditando.nombre,
        descripcion: productoEditando.descripcion,
        precio: productoEditando.precio.replace('$', ''),
        categoria: productoEditando.categoria || 'Acción'
      });
    } else {
      setFormData({
        titulo: '',
        descripcion: '',
        precio: '',
        categoria: 'Acción'
      });
    }
  }, [isEditing, productoEditando]);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = () => {
    if (!formData.titulo || !formData.descripcion || !formData.precio) {
      window.alert('Por favor completa todos los campos');
      return;
    }

    const producto = {
      nombre: formData.titulo,
      descripcion: formData.descripcion,
      precio: `$${formData.precio}`,
      categoria: formData.categoria
    };

    if (isEditing) {
      onEditar(producto);
    } else {
      onCrear(producto);
    }

    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <div className="modal-header">
          <h2>{isEditing ? 'Editar Producto' : 'Crear Nuevo Producto'}</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          <label htmlFor="titulo"><span>🏷️</span> Título</label>
          <input 
            type="text" 
            id="titulo" 
            placeholder="Escribe el título..." 
            value={formData.titulo}
            onChange={handleInputChange}
          />

          <label htmlFor="descripcion"><span>📝</span> Descripción</label>
          <textarea 
            id="descripcion" 
            placeholder="Escribe la descripción..."
            value={formData.descripcion}
            onChange={handleInputChange}
          ></textarea>

          <label htmlFor="precio"><span>$</span> Precio</label>
          <input 
            type="number" 
            id="precio" 
            placeholder="0.00"
            value={formData.precio}
            onChange={handleInputChange}
          />

          <label htmlFor="categoria"><span>🏷️</span> Categoría</label>
          <select 
            id="categoria" 
            value={formData.categoria}
            onChange={handleInputChange}
          >
            <option value="Acción">Acción</option>
            <option value="Aventura">Aventura</option>
            <option value="RPG">RPG</option>
            <option value="Estrategia">Estrategia</option>
            <option value="Deportes">Deportes</option>
            <option value="Carreras">Carreras</option>
            <option value="Música">Música</option>
            <option value="Simulación">Simulación</option>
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

export default NuevoProductoModal;
