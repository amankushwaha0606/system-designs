const BaseRepository = require("./BaseRepository");

class ReviewRepository extends BaseRepository {
    findByHotelId(hotelId) {
        return this.findBy((r) => r.hotelId === hotelId);
    }

    findByCustomerId(customerId) {
        return this.findBy((r) => r.customerId === customerId);
    }
}

module.exports = ReviewRepository;
