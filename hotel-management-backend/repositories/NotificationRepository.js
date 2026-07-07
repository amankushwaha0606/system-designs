const BaseRepository = require("./BaseRepository");

class NotificationRepository extends BaseRepository {
    findByBookingId(bookingId) {
        return this.findBy((n) => n.bookingId === bookingId);
    }
}

module.exports = NotificationRepository;
