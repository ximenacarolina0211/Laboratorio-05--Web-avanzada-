const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

app.get('/', (req, res) => {
  res.json({ message: 'API RESTful en funcionamiento' });
});

// Rutas de la API
const ticketRoutes = require('./routes/tickets.routes');
const notificationRoutes = require('./routes/notification.routes');

app.use('/tickets', ticketRoutes);
app.use('/notifications', notificationRoutes);

// Middleware global de manejo de errores
const errorHandler = (err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || 'Error interno del servidor';

  console.error(`[ERROR] ${status} - ${message}`);
  console.error(err.stack);

  res.status(status).json({
    error: {
      status: status,
      message: message,
      timestamp: new Date().toISOString()
    }
  });
};

app.use(errorHandler);

app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});
