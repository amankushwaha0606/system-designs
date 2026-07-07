const { PaymentStatus } = require("../enums");

class Payment {
    constructor(id, bookingId, amount, method) {
        this.id = id;
        this.bookingId = bookingId;
        this.amount = amount;
        this.method = method;       // PaymentMethod enum
        this.status = PaymentStatus.PENDING;
        this.createdAt = new Date();
    }
}

module.exports = Payment;
