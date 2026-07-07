class Notification {
    constructor(id, bookingId, message, type, channel) {
        this.id = id;
        this.bookingId = bookingId;
        this.message = message;
        this.type = type;         // NotificationType enum
        this.channel = channel;   // NotificationChannel enum
        this.status = "SENT";
        this.sentAt = new Date();
    }
}

module.exports = Notification;
