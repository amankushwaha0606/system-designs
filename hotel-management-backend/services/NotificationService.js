const Notification = require("../models/Notification");
const { NotificationType, NotificationChannel } = require("../enums");

// ====== Observer Pattern ======
// Other services emit events, NotificationService reacts to them.

class NotificationService {
    constructor(notificationRepo) {
        this.notificationRepo = notificationRepo;
        this.handlers = new Map();
        this._registerDefaults();
    }

    _registerDefaults() {
        this.subscribe("booking_created", (booking, customer) => {
            this.send(
                booking.id,
                `Booking #${booking.id} confirmed for ${customer.name}. Check-in: ${booking.checkIn.toDateString()}`,
                NotificationType.BOOKING_CONFIRMATION,
                NotificationChannel.EMAIL
            );
        });

        this.subscribe("booking_cancelled", (booking, customer) => {
            this.send(
                booking.id,
                `Booking #${booking.id} for ${customer.name} has been cancelled.`,
                NotificationType.CANCELLATION,
                NotificationChannel.EMAIL
            );
        });

        this.subscribe("payment_success", (booking, customer, payment) => {
            this.send(
                booking.id,
                `Payment of $${payment.amount} received for booking #${booking.id}.`,
                NotificationType.PAYMENT_SUCCESS,
                NotificationChannel.EMAIL
            );
        });

        this.subscribe("refund_processed", (booking, customer, refundAmount) => {
            this.send(
                booking.id,
                `Refund of $${refundAmount} processed for booking #${booking.id}.`,
                NotificationType.REFUND_PROCESSED,
                NotificationChannel.EMAIL
            );
        });
    }

    subscribe(event, handler) {
        if (!this.handlers.has(event)) {
            this.handlers.set(event, []);
        }
        this.handlers.get(event).push(handler);
    }

    emit(event, ...args) {
        const eventHandlers = this.handlers.get(event) || [];
        for (const handler of eventHandlers) {
            handler(...args);
        }
    }

    send(bookingId, message, type, channel) {
        const notification = new Notification(
            this.notificationRepo.generateId(),
            bookingId,
            message,
            type,
            channel
        );
        this.notificationRepo.save(notification);
        console.log(`  [Notification] [${channel}] ${message}`);
        return notification;
    }

    getNotificationsByBooking(bookingId) {
        return this.notificationRepo.findByBookingId(bookingId);
    }
}

module.exports = NotificationService;
