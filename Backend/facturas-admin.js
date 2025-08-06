// Endpoints para editar y eliminar facturas
const express = require('express');
const router = express.Router();
const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'nexus'
});

// Eliminar factura
router.delete('/api/facturas/:id', (req, res) => {
  const { id } = req.params;
  connection.query('DELETE FROM Factura WHERE Id_factura = ?', [id], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Factura eliminada', id });
  });
});

// Editar factura (solo estado y tipo de pago)
router.put('/api/facturas/editar/:id', (req, res) => {
  const { id } = req.params;
  const { Estado, Tipo_pago } = req.body;
  connection.query(
    'UPDATE Factura SET Estado = ?, Tipo_pago = ? WHERE Id_factura = ?',
    [Estado, Tipo_pago, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Factura actualizada', id });
    }
  );
});

module.exports = router;
