class Room {
    constructor(id, hotelId, roomNumber, type, rate, capacity) {
        this.id = id;
        this.hotelId = hotelId;
        this.roomNumber = roomNumber;
        this.type = type;
        this.rate = rate;
        this.capacity = capacity;
    }
}

module.exports = Room;
