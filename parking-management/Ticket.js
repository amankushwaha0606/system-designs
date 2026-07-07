class Ticket {
    constructor(id, vehicleId, spotId) {
        this.id = id;
        this.vehicleId = vehicleId;
        this.spotId = spotId;
        this.entryTime = new Date();
        this.exitTime = null;
    }

    close() {
        this.exitTime = new Date();
    }
}

module.exports = Ticket;
