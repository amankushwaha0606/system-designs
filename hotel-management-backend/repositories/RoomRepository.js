const BaseRepository = require("./BaseRepository");

class RoomRepository extends BaseRepository {
    findByHotelId(hotelId) {
        return this.findBy((r) => r.hotelId === hotelId);
    }

    findByHotelAndType(hotelId, type) {
        return this.findBy((r) => r.hotelId === hotelId && r.type === type);
    }

    findByHotelFiltered(hotelId, type, maxRate) {
        return this.findBy((r) => {
            if (r.hotelId !== hotelId) return false;
            if (type && r.type !== type) return false;
            if (maxRate && r.rate > maxRate) return false;
            return true;
        });
    }
}

module.exports = RoomRepository;
