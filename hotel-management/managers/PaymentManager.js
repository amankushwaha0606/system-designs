const Payment = require("../entities/Payment");
const { PaymentStatus } = require("../enums");

// ====== Strategy Pattern: Cancellation Policies ======

class FullRefundPolicy {
    calculate(payment) {
        return payment.amount;
    }
}

class PartialRefundPolicy {
    constructor(percentage = 50) {
        this.percentage = percentage;
    }
    calculate(payment) {
        return (payment.amount * this.percentage) / 100;
    }
}

class NoRefundPolicy {
    calculate() {
        return 0;
    }
}

// Selects the right policy based on how far in advance the cancellation is
function getCancellationPolicy(booking) {
    const now = new Date();
    const hoursUntilCheckIn = (booking.checkIn - now) / (1000 * 60 * 60);

    if (hoursUntilCheckIn >= 48) return new FullRefundPolicy();
    if (hoursUntilCheckIn >= 24) return new PartialRefundPolicy(50);
    return new NoRefundPolicy();
}

// ====== Payment Manager ======

class PaymentManager {
    constructor() {
        this.payments = new Map(); // payment_id -> Payment
        this.nextId = 1;
    }

    makePayment(bookingId, amount, method) {
        const payment = new Payment(this.nextId++, bookingId, amount, method);
        // Simulate payment processing
        payment.status = PaymentStatus.COMPLETED;
        this.payments.set(payment.id, payment);
        return payment;
    }

    refundPayment(paymentId, booking) {
        const payment = this._getPayment(paymentId);
        if (payment.status !== PaymentStatus.COMPLETED) {
            throw new Error(`Payment ${paymentId} is not in COMPLETED state.`);
        }

        const policy = getCancellationPolicy(booking);
        const refundAmount = policy.calculate(payment);

        if (refundAmount === 0) {
            console.log(
                `  [Payment] No refund for booking ${booking.id} (cancelled too late).`
            );
            return { refundAmount: 0, policy: policy.constructor.name };
        }

        payment.status = PaymentStatus.REFUNDED;
        console.log(
            `  [Payment] Refunded $${refundAmount} for booking ${booking.id} (${policy.constructor.name}).`
        );
        return { refundAmount, policy: policy.constructor.name };
    }

    getPayment(paymentId) {
        return this._getPayment(paymentId);
    }

    getPaymentByBooking(bookingId) {
        return [...this.payments.values()].find(
            (p) => p.bookingId === bookingId
        );
    }

    _getPayment(paymentId) {
        const payment = this.payments.get(paymentId);
        if (!payment) {
            throw new Error(`Payment ${paymentId} not found.`);
        }
        return payment;
    }
}

module.exports = { PaymentManager, getCancellationPolicy };
