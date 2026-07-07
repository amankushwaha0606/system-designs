const BaseRepository = require("./BaseRepository");
const { BookingStatus } = require("../enums");

class BookingRepository extends BaseRepository {
    findByCustomerId(customerId) {
        return this.findBy((b) => b.customerId === customerId);
    }

    findByRoomId(roomId) {
        return this.findBy((b) => b.roomId === roomId);
    }

    // Find active (non-cancelled, non-checked-out) bookings that overlap with given dates
    findOverlapping(roomId, checkIn, checkOut) {
        const reqIn = new Date(checkIn);
        const reqOut = new Date(checkOut);

        return this.findBy((b) => {
            if (b.roomId !== roomId) return false;
            if (
                b.status === BookingStatus.CANCELLED ||
                b.status === BookingStatus.CHECKED_OUT
            ) {
                return false;
            }
            // Overlap: start1 < end2 AND start2 < end1
            return b.checkIn < reqOut && reqIn < b.checkOut;
        });
    }
}

module.exports = BookingRepository;
