const { randomBytes } = require("crypto");
const TicketRepository = require("../repositories/TicketRepository");
const NotificationService = require("./NotificationService");

const generateShortId = () => randomBytes(4).toString("hex");

class TicketService {
  constructor() {
    this.repo = new TicketRepository();
    this.notificationService = new NotificationService();
  }

  createTicket(data) {
    const ticket = {
      id: generateShortId(),
      title: data.title || "",
      description: data.description || "",
      status: "nuevo",
      priority: data.priority || "medium",
      assignedUser: null
    };

    this.repo.save(ticket);
    this.notificationService.create("email", `Nuevo ticket creado: ${ticket.title}`, ticket.id);

    return ticket;
  }

  assignTicket(id, user) {
    const ticket = this.repo.update(id, { assignedUser: user });
    if (ticket) {
      this.notificationService.create("email", `El ticket ${ticket.id} fue asignado a ${user}`, ticket.id);
    }
    return ticket;
  }

  changeStatus(id, newStatus) {
    const ticket = this.repo.update(id, { status: newStatus });
    if (ticket) {
      this.notificationService.create("push", `El ticket ${ticket.id} cambió a ${newStatus}`, ticket.id);
    }
    return ticket;
  }

  listNotificationsByTicket(ticketId) {
    return this.notificationService.listByTicket(ticketId);
  }

  list(page = 1, limit = 5) {
    const allTickets = this.repo.findAll();
    const totalItems = allTickets.length;
    const totalPages = Math.ceil(totalItems / limit);
    const skip = (page - 1) * limit;

    if (page > totalPages && totalItems > 0) {
      return {
        data: [],
        pagination: {
          page: page,
          limit: limit,
          totalItems: totalItems,
          totalPages: totalPages,
          hasNextPage: false,
          hasPrevPage: page > 1
        },
        message: "Página fuera de rango"
      };
    }

    const data = allTickets.slice(skip, skip + limit);

    return {
      data: data,
      pagination: {
        page: page,
        limit: limit,
        totalItems: totalItems,
        totalPages: totalPages,
        hasNextPage: skip + limit < totalItems,
        hasPrevPage: page > 1
      }
    };
  }

  deleteTicket(id) {
    const deleted = this.repo.delete(id);
    if (!deleted) {
      throw new Error("Ticket no encontrado");
    }
    return true;
  }
}

module.exports = TicketService;

