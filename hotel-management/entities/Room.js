class Room {
    constructor(id, hotelId, roomNumber, type, rate, capacity) {
        this.id = id;
        this.hotelId = hotelId;
        this.roomNumber = roomNumber;
        this.type = type;       // RoomType enum
        this.rate = rate;       // per night
        this.capacity = capacity;
    }
}

module.exports = Room;
