const ParkingSpot = require("./ParkingSpot");
const Ticket = require("./Ticket");

const SIZE_ORDER = { SMALL: 0, MEDIUM: 1, LARGE: 2 };
const HOURLY_RATE = { SMALL: 2, MEDIUM: 4, LARGE: 6 };
const MS_PER_HOUR = 1000 * 60 * 60;

class ParkingLot {
    constructor() {
        this.nextSpotId = 1;
        this.nextTicketId = 1;
        this.spots = new Map(); // spotId -> ParkingSpot
        this.vehicles = new Map(); // vehicleId -> Vehicle
        this.tickets = new Map(); // ticketId -> Ticket
    }

    addParkingSpot(floor, size) {
        const spot = new ParkingSpot(this.nextSpotId++, floor, size);
        this.spots.set(spot.id, spot);
        return spot;
    }

    removeParkingSpot(spotId) {
        const spot = this.spots.get(spotId);
        if (!spot) throw new Error(`Spot ${spotId} not found.`);
        if (spot.isOccupied) throw new Error(`Cannot remove occupied spot ${spotId}.`);
        this.spots.delete(spotId);
    }

    availableSpots(size) {
        const results = [];
        for (const spot of this.spots.values()) {
            if (!spot.isOccupied && (!size || spot.size === size)) {
                results.push(spot);
            }
        }
        return results;
    }

    // Picks the smallest spot that can still fit the vehicle, so large spots
    // stay free for vehicles that actually need them.
    findFittingSpot(vehicleSize) {
        let best = null;
        for (const spot of this.spots.values()) {
            if (spot.isOccupied) continue;
            if (SIZE_ORDER[spot.size] < SIZE_ORDER[vehicleSize]) continue;
            if (!best || SIZE_ORDER[spot.size] < SIZE_ORDER[best.size]) {
                best = spot;
            }
        }
        return best;
    }

    parkVehicle(vehicle) {
        if (this.vehicles.has(vehicle.id)) {
            throw new Error(`Vehicle ${vehicle.id} is already parked.`);
        }

        const spot = this.findFittingSpot(vehicle.size);
        if (!spot) {
            throw new Error(`No available spot for a ${vehicle.size} vehicle.`);
        }

        spot.occupy(vehicle.id);
        this.vehicles.set(vehicle.id, vehicle);

        const ticket = new Ticket(this.nextTicketId++, vehicle.id, spot.id);
        this.tickets.set(ticket.id, ticket);
        return ticket;
    }

    unparkVehicle(ticketId) {
        const ticket = this.tickets.get(ticketId);
        if (!ticket) throw new Error(`Ticket ${ticketId} not found.`);
        if (ticket.exitTime) throw new Error(`Ticket ${ticketId} is already closed.`);

        ticket.close();

        const spot = this.spots.get(ticket.spotId);
        spot.vacate();
        this.vehicles.delete(ticket.vehicleId);

        return { ticket, fee: this.calculateFee(ticket) };
    }

    calculateFee(ticket) {
        const spot = this.spots.get(ticket.spotId);
        const durationMs = (ticket.exitTime || new Date()) - ticket.entryTime;
        const hours = Math.max(1, Math.ceil(durationMs / MS_PER_HOUR)); // minimum 1 hour billed
        return hours * HOURLY_RATE[spot.size];
    }
}

module.exports = ParkingLot;
