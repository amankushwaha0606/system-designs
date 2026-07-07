const BaseRepository = require("./BaseRepository");

class ServiceRequestRepository extends BaseRepository {
    findByBookingId(bookingId) {
        return this.findBy((r) => r.bookingId === bookingId);
    }
}

module.exports = ServiceRequestRepository;
