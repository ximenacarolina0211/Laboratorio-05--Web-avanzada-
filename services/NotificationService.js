const { randomBytes } = require("crypto");
const NotificationRepository = require("../repositories/NotificationRepository");

const generateShortId = () => randomBytes(4).toString("hex");

class NotificationService {
  constructor() {
    this.repo = new NotificationRepository();
  }

  create(type, message, ticketId) {
    const notification = {
      id: generateShortId(),
      type,
      message,
      status: "pending",
      ticketId
    };
    return this.repo.save(notification);
  }

  list() {
    return this.repo.findAll();
  }

  listByTicket(ticketId) {
    return this.repo.findAll().filter(notification => notification.ticketId === ticketId);
  }
}
module.exports = NotificationService;
