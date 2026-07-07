const BaseRepository = require("./BaseRepository");

class StaffRepository extends BaseRepository {
    findByHotelId(hotelId) {
        return this.findBy((s) => s.hotelId === hotelId);
    }

    findByRole(hotelId, role) {
        return this.findBy((s) => s.hotelId === hotelId && s.role === role);
    }
}

module.exports = StaffRepository;
