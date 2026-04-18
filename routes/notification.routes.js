const express = require('express');
const router = express.Router();
const controller = require('../controllers/NotificationController');

// Rutas para notificaciones
router.get('/', controller.list);
router.post('/', (req, res) => {
  res.json({ message: 'Notificación creada' });
});

router.get('/:id', (req, res) => {
  res.json({ message: `Notificación ${req.params.id}` });
});

router.put('/:id', (req, res) => {
  res.json({ message: `Notificación ${req.params.id} actualizada` });
});

router.delete('/:id', (req, res) => {
  res.json({ message: `Notificación ${req.params.id} eliminada` });
});

module.exports = router;