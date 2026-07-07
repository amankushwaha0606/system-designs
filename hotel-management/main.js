const HotelManagementSystem = require("./managers/HotelManagementSystem");
const { RoomType, PaymentMethod, StaffRole } = require("./enums");

const system = new HotelManagementSystem();

// Dates are relative to "now" so the demo's cancellation-policy scenarios
// (which compare booking.checkIn to the real clock) stay correct no matter
// when this script is run, instead of drifting into the past.
const daysFromNow = (n) => {
    const d = new Date();
    d.setDate(d.getDate() + n);
    return d;
};

// ====== 1. Setup Hotel ======
console.log("=== Setting up Hotel ===");
const hotel = system.createHotel("Grand Plaza", "New York");
console.log(`Created hotel: ${hotel.name} (${hotel.location})`);

// Add rooms
const room101 = system.addRoom(hotel.id, "101", RoomType.SINGLE, 100, 1);
const room201 = system.addRoom(hotel.id, "201", RoomType.DOUBLE, 180, 2);
const room301 = system.addRoom(hotel.id, "301", RoomType.SUITE, 350, 4);
console.log(`Added rooms: 101 (Single $100), 201 (Double $180), 301 (Suite $350)`);

// Add staff
const receptionist = system.addStaff(hotel.id, "Alice", StaffRole.RECEPTIONIST, "alice@hotel.com");
const housekeeper = system.addStaff(hotel.id, "Bob", StaffRole.HOUSEKEEPING, "bob@hotel.com");
console.log(`Added staff: Alice (Receptionist), Bob (Housekeeping)`);

// Add services
const roomService = system.addService(hotel.id, "Room Service", "In-room dining", 25);
const laundry = system.addService(hotel.id, "Laundry", "Wash & iron", 15);
console.log(`Added services: Room Service ($25), Laundry ($15)`);

// ====== 2. Create Customer ======
console.log("\n=== Customer Registration ===");
const customer = system.createCustomer("John Doe", "john@email.com", "555-1234");
console.log(`Registered: ${customer.name} (${customer.email})`);

// ====== 3. Search Available Rooms ======
console.log("\n=== Searching Available Rooms ===");
const checkIn = daysFromNow(30);
const checkOut = daysFromNow(33);
const available = system.searchAvailableRooms(hotel.id, checkIn, checkOut);
console.log(`Available rooms for ${checkIn.toDateString()} to ${checkOut.toDateString()}:`);
available.forEach((r) =>
    console.log(`  Room ${r.roomNumber} - ${r.type} - $${r.rate}/night - Capacity: ${r.capacity}`)
);

// ====== 4. Book a Room ======
console.log("\n=== Creating Booking ===");
const booking = system.createBooking(customer.id, room201.id, checkIn, checkOut, 2);
console.log(`Booking #${booking.id}: Room ${room201.roomNumber}, ${booking.getNights()} nights`);

// ====== 5. Make Payment ======
console.log("\n=== Making Payment ===");
const payment = system.makePayment(booking.id, PaymentMethod.CREDIT_CARD);
console.log(`Payment #${payment.id}: $${payment.amount} via ${payment.method} - ${payment.status}`);

// ====== 6. Verify Room Not Available for Overlapping Dates ======
console.log("\n=== Availability After Booking ===");
const availableAfter = system.searchAvailableRooms(hotel.id, checkIn, checkOut);
console.log(`Available rooms for same dates now:`);
availableAfter.forEach((r) =>
    console.log(`  Room ${r.roomNumber} - ${r.type} - $${r.rate}/night`)
);
console.log(`  (Room 201 is no longer available)`);

// ====== 7. Check In ======
console.log("\n=== Check In ===");
system.checkIn(booking.id);

// ====== 8. Request Room Services ======
console.log("\n=== Room Services ===");
const serviceReq1 = system.requestService(booking.id, roomService.id, housekeeper.id);
const serviceReq2 = system.requestService(booking.id, laundry.id, housekeeper.id);
system.completeService(serviceReq1.id);
system.completeService(serviceReq2.id);

// ====== 9. Check Out ======
console.log("\n=== Check Out ===");
const checkOutResult = system.checkOut(booking.id);
console.log(`Total service charges: $${checkOutResult.serviceCharges}`);

// ====== 10. Leave Review ======
console.log("\n=== Leaving Review ===");
const review = system.leaveReview(customer.id, hotel.id, 4, "Great stay, loved the room service!");
console.log(`Review: ${review.rating}/5 - "${review.comment}"`);
console.log(`Hotel average rating: ${system.getHotelRating(hotel.id)}`);

// ====== 11. Cancellation Flow (separate booking) ======
console.log("\n=== Cancellation Flow ===");
const customer2 = system.createCustomer("Jane Smith", "jane@email.com", "555-5678");
const booking2 = system.createBooking(customer2.id, room301.id, daysFromNow(60), daysFromNow(62), 3);
const payment2 = system.makePayment(booking2.id, PaymentMethod.UPI);
console.log(`Booking #${booking2.id}: $${payment2.amount} paid`);

console.log("Cancelling booking (48h+ in advance → full refund):");
const cancelResult = system.cancelBooking(booking2.id);
console.log(`Booking status: ${cancelResult.booking.status}`);
if (cancelResult.refundResult) {
    console.log(`Refund policy: ${cancelResult.refundResult.policy}`);
}

// ====== 12. Overlapping Booking Prevention ======
console.log("\n=== Overlapping Booking Prevention ===");
// Book room 101 (still active, not checked out)
const booking3 = system.createBooking(customer.id, room101.id, daysFromNow(90), daysFromNow(94), 1);
system.makePayment(booking3.id, PaymentMethod.CASH);
console.log(`Booked room 101 for ${booking3.checkIn.toDateString()} - ${booking3.checkOut.toDateString()}`);

try {
    // Try to book same room for overlapping dates
    system.createBooking(customer.id, room101.id, daysFromNow(92), daysFromNow(96), 1);
} catch (e) {
    console.log(`Correctly blocked: ${e.message}`);
}

// ====== 13. Capacity Check ======
console.log("\n=== Capacity Check ===");
try {
    // Room 101 is SINGLE (capacity 1), try booking 3 guests
    system.createBooking(customer.id, room101.id, daysFromNow(120), daysFromNow(122), 3);
} catch (e) {
    console.log(`Correctly blocked: ${e.message}`);
}

// ====== 14. View Booking History ======
console.log("\n=== Booking History for John Doe ===");
const history = system.getBookingsByCustomer(customer.id);
history.forEach((b) =>
    console.log(`  Booking #${b.id}: Room ${b.roomId} | ${b.status} | ${b.checkIn.toDateString()} - ${b.checkOut.toDateString()}`)
);

console.log("\n=== All Notifications for Booking #1 ===");
const notifications = system.getNotificationsByBooking(booking.id);
notifications.forEach((n) =>
    console.log(`  [${n.type}] ${n.message}`)
);

console.log("\nDone!");
