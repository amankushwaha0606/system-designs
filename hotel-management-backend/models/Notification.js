class Notification {
    constructor(id, bookingId, message, type, channel) {
        this.id = id;
        this.bookingId = bookingId;
        this.message = message;
        this.type = type;
        this.channel = channel;
        this.status = "SENT";
        this.sentAt = new Date();
    }
}

module.exports = Notification;
