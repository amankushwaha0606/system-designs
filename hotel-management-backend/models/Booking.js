const { BookingStatus } = require("../enums");

class Booking {
    constructor(id, customerId, roomId, checkIn, checkOut, guestCount) {
        this.id = id;
        this.customerId = customerId;
        this.roomId = roomId;
        this.checkIn = new Date(checkIn);
        this.checkOut = new Date(checkOut);
        this.guestCount = guestCount;
        this.status = BookingStatus.PENDING;
        this.paymentId = null;
        this.createdAt = new Date();
    }

    getNights() {
        const diffMs = this.checkOut - this.checkIn;
        return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    }
}

module.exports = Booking;
