const BaseRepository = require("./BaseRepository");

class HotelRepository extends BaseRepository {
    findByLocation(location) {
        return this.findBy((h) => h.location === location);
    }
}

module.exports = HotelRepository;
