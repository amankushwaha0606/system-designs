const RoomType = Object.freeze({
    SINGLE: "SINGLE",
    DOUBLE: "DOUBLE",
    SUITE: "SUITE",
    DELUXE: "DELUXE",
});

const BookingStatus = Object.freeze({
    PENDING: "PENDING",
    CONFIRMED: "CONFIRMED",
    CHECKED_IN: "CHECKED_IN",
    CHECKED_OUT: "CHECKED_OUT",
    CANCELLED: "CANCELLED",
});

const PaymentStatus = Object.freeze({
    PENDING: "PENDING",
    COMPLETED: "COMPLETED",
    FAILED: "FAILED",
    REFUNDED: "REFUNDED",
});

const PaymentMethod = Object.freeze({
    CREDIT_CARD: "CREDIT_CARD",
    CASH: "CASH",
    UPI: "UPI",
});

const NotificationType = Object.freeze({
    BOOKING_CONFIRMATION: "BOOKING_CONFIRMATION",
    CANCELLATION: "CANCELLATION",
    CHECK_IN_REMINDER: "CHECK_IN_REMINDER",
    PAYMENT_SUCCESS: "PAYMENT_SUCCESS",
    REFUND_PROCESSED: "REFUND_PROCESSED",
});

const NotificationChannel = Object.freeze({
    EMAIL: "EMAIL",
    SMS: "SMS",
});

const ServiceRequestStatus = Object.freeze({
    REQUESTED: "REQUESTED",
    IN_PROGRESS: "IN_PROGRESS",
    COMPLETED: "COMPLETED",
});

const StaffRole = Object.freeze({
    RECEPTIONIST: "RECEPTIONIST",
    HOUSEKEEPING: "HOUSEKEEPING",
    MANAGER: "MANAGER",
    ROOM_SERVICE: "ROOM_SERVICE",
});

module.exports = {
    RoomType,
    BookingStatus,
    PaymentStatus,
    PaymentMethod,
    NotificationType,
    NotificationChannel,
    ServiceRequestStatus,
    StaffRole,
};
