const Payment = require("../models/Payment");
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

function getCancellationPolicy(booking) {
    const now = new Date();
    const hoursUntilCheckIn = (booking.checkIn - now) / (1000 * 60 * 60);

    if (hoursUntilCheckIn >= 48) return new FullRefundPolicy();
    if (hoursUntilCheckIn >= 24) return new PartialRefundPolicy(50);
    return new NoRefundPolicy();
}

// ====== Payment Service ======

class PaymentService {
    constructor(paymentRepo) {
        this.paymentRepo = paymentRepo;
    }

    makePayment(bookingId, amount, method) {
        const payment = new Payment(
            this.paymentRepo.generateId(),
            bookingId,
            amount,
            method
        );
        payment.status = PaymentStatus.COMPLETED;
        return this.paymentRepo.save(payment);
    }

    refundPayment(paymentId, booking) {
        const payment = this.paymentRepo.findById(paymentId);
        if (!payment) throw new Error(`Payment ${paymentId} not found.`);
        if (payment.status !== PaymentStatus.COMPLETED) {
            throw new Error(`Payment ${paymentId} is not in COMPLETED state.`);
        }

        const policy = getCancellationPolicy(booking);
        const refundAmount = policy.calculate(payment);

        if (refundAmount > 0) {
            payment.status = PaymentStatus.REFUNDED;
            this.paymentRepo.save(payment);
        }

        return {
            refundAmount,
            policy: policy.constructor.name,
        };
    }

    getPayment(paymentId) {
        const payment = this.paymentRepo.findById(paymentId);
        if (!payment) throw new Error(`Payment ${paymentId} not found.`);
        return payment;
    }

    getPaymentByBooking(bookingId) {
        return this.paymentRepo.findByBookingId(bookingId);
    }
}

module.exports = PaymentService;
