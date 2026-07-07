// Context for the parking management system

/*

- Vehicle

    - id
    - numberPlate
    - size (SMALL, MEDIUM, LARGE)

- Parking Spot

    - id
    - floor
    - size (SMALL, MEDIUM, LARGE)
    - isOccupied
    - vehicleId

- Ticket

    - id
    - vehicleId
    - spotId
    - entryTime
    - exitTime

- Parking Lot

    - spots Map<spotId, ParkingSpot>
    - vehicles Map<vehicleId, Vehicle>
    - tickets Map<ticketId, Ticket>

    - parkVehicle(vehicle) → Ticket
    - unparkVehicle(ticketId) → Fee
    - availableSpots(size?) → ParkingSpot[]
    - addParkingSpot(parkingSpot)
    - removeParkingSpot(spotId)

Lookup flow: ticketId → Ticket.vehicleId → vehicles.get(vehicleId) → numberPlate, size

*/
