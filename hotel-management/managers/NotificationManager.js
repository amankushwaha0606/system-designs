const Notification = require("../entities/Notification");
const { NotificationType, NotificationChannel } = require("../enums");

// ====== Observer Pattern ======
// NotificationManager subscribes to booking events.
// Instead of BookingManager calling NotificationManager directly,
// the facade emits events and NotificationManager reacts.

class NotificationManager {
    constructor() {
        this.notifications = new Map(); // notification_id -> Notification
        this.nextId = 1;
        // Map of event type -> handler functions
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

    // Subscribe to an event
    subscribe(event, handler) {
        if (!this.handlers.has(event)) {
            this.handlers.set(event, []);
        }
        this.handlers.get(event).push(handler);
    }

    // Emit an event to all subscribers
    emit(event, ...args) {
        const eventHandlers = this.handlers.get(event) || [];
        for (const handler of eventHandlers) {
            handler(...args);
        }
    }

    send(bookingId, message, type, channel) {
        const notification = new Notification(
            this.nextId++,
            bookingId,
            message,
            type,
            channel
        );
        this.notifications.set(notification.id, notification);
        console.log(`  [Notification] [${channel}] ${message}`);
        return notification;
    }

    getNotificationsByBooking(bookingId) {
        return [...this.notifications.values()].filter(
            (n) => n.bookingId === bookingId
        );
    }
}

module.exports = NotificationManager;
