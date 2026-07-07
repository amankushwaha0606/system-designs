const BaseRepository = require("./BaseRepository");

class ServiceRepository extends BaseRepository {
    findByHotelId(hotelId) {
        return this.findBy((s) => s.hotelId === hotelId);
    }
}

module.exports = ServiceRepository;
