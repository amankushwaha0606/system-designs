const BaseRepository = require("./BaseRepository");

class PaymentRepository extends BaseRepository {
    findByBookingId(bookingId) {
        return this.findBy((p) => p.bookingId === bookingId)[0] || null;
    }
}

module.exports = PaymentRepository;
