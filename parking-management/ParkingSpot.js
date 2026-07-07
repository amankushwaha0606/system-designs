class ParkingSpot {
    constructor(id, floor, size) {
        this.id = id;
        this.floor = floor;
        this.size = size; // SMALL, MEDIUM, LARGE
        this.isOccupied = false;
        this.vehicleId = null;
    }

    occupy(vehicleId) {
        this.isOccupied = true;
        this.vehicleId = vehicleId;
    }

    vacate() {
        this.isOccupied = false;
        this.vehicleId = null;
    }
}

module.exports = ParkingSpot;
