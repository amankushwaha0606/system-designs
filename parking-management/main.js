const ParkingLot = require("./ParkingLot");
const Vehicle = require("./Vehicle");

const lot = new ParkingLot();

console.log("=== Setting up Parking Lot ===");
lot.addParkingSpot(1, "SMALL");
lot.addParkingSpot(1, "MEDIUM");
const largeSpot = lot.addParkingSpot(2, "LARGE");
console.log(`Added 3 spots across 2 floors. Available: ${lot.availableSpots().length}`);

console.log("\n=== Parking a Small Car ===");
const car = new Vehicle(1, "MH-12-AB-1234", "SMALL");
const carTicket = lot.parkVehicle(car);
console.log(`Ticket #${carTicket.id} issued for spot #${carTicket.spotId}`);
console.log(`Available spots now: ${lot.availableSpots().length}`);

console.log("\n=== Parking a Large Truck ===");
const truck = new Vehicle(2, "MH-12-CD-5678", "LARGE");
const truckTicket = lot.parkVehicle(truck);
console.log(`Ticket #${truckTicket.id} issued for spot #${truckTicket.spotId} (should be the LARGE spot)`);
console.log(`Correctly matched large spot: ${truckTicket.spotId === largeSpot.id}`);

console.log("\n=== Lot Full for Another Large Vehicle ===");
try {
    lot.parkVehicle(new Vehicle(3, "MH-12-EF-9999", "LARGE"));
} catch (e) {
    console.log(`Correctly blocked: ${e.message}`);
}

console.log("\n=== Unparking the Car ===");
const { fee } = lot.unparkVehicle(carTicket.id);
console.log(`Fee charged: $${fee} (minimum 1 hour billed)`);
console.log(`Available spots now: ${lot.availableSpots().length}`);

console.log("\nDone!");
