class Hotel {
    constructor(id, name, location) {
        this.id = id;
        this.name = name;
        this.location = location;
        this.rooms = new Map();    // room_id -> Room
        this.services = new Map(); // service_id -> Service
        this.staff = new Map();    // staff_id -> Staff
    }

    addRoom(room) {
        this.rooms.set(room.id, room);
    }

    removeRoom(roomId) {
        this.rooms.delete(roomId);
    }

    addService(service) {
        this.services.set(service.id, service);
    }

    addStaff(staff) {
        this.staff.set(staff.id, staff);
    }

    removeStaff(staffId) {
        this.staff.delete(staffId);
    }

    getRoomsByType(type) {
        return [...this.rooms.values()].filter((r) => r.type === type);
    }
}

module.exports = Hotel;
