const TicketService = require("../services/TicketService");
const service = new TicketService();

exports.create = (req, res) => {
  const { title, description, priority } = req.body;

  if (!title || !description) {
    return res.status(400).json({
      error: "title y description son requeridos",
      example: {
        title: "Problema 1",
        description: "Ocurrió un error en el sistema"
      }
    });
  }

  const ticket = service.createTicket({ title, description, priority });
  res.status(201).json(ticket);
};

exports.list = (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;

    if (page < 1 || limit < 1) {
      const err = new Error("page y limit deben ser mayores a 0");
      err.status = 400;
      return next(err);
    }

    const result = service.list(page, limit);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};

exports.assign = (req, res, next) => {
  const { id } = req.params;
  const { user } = req.body;
  const ticket = service.assignTicket(id, user);
  if (!ticket) {
    const err = new Error("Ticket no encontrado");
    err.status = 404;
    return next(err);
  }
  res.status(200).json(ticket);
};

exports.changeStatus = (req, res, next) => {
  const { id } = req.params;
  const { status } = req.body;
  const ticket = service.changeStatus(id, status);
  if (!ticket) {
    const err = new Error("Ticket no encontrado");
    err.status = 404;
    return next(err);
  }
  res.status(200).json(ticket);
};

exports.notifications = (req, res, next) => {
  try {
    const { id } = req.params;
    const notifications = service.listNotificationsByTicket(id);
    res.status(200).json({ ticketId: id, notifications });
  } catch (err) {
    next(err);
  }
};

exports.delete = (req, res, next) => {
  try {
    service.deleteTicket(req.params.id);
    res.json({ message: "Ticket eliminado correctamente" });
  } catch (err) {
    err.status = 404;
    next(err);
  }
}
