// Seed script — starts the server and runs a full booking flow via HTTP requests.
// Run: npm start (in one terminal), then: node seed.js (in another)

const BASE = "http://localhost:3000/api";

async function request(method, path, body) {
    const url = `${BASE}${path}`;
    const options = {
        method,
        headers: { "Content-Type": "application/json" },
    };
    if (body) options.body = JSON.stringify(body);

    const res = await fetch(url);
    if (method !== "GET") {
        const res2 = await fetch(url, options);
        const data = await res2.json();
        if (res2.status >= 400) {
            console.log(`  ERROR: ${data.error}`);
            return data;
        }
        return data;
    }
    return await res.json();
}

async function post(path, body) {
    const url = `${BASE}${path}`;
    const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    });
    const data = await res.json();
    if (res.status >= 400) console.log(`  ERROR: ${data.error}`);
    return data;
}

async function get(path) {
    const url = `${BASE}${path}`;
    const res = await fetch(url);
    return await res.json();
}

async function seed() {
    console.log("=== 1. Create Hotel ===");
    const hotel = await post("/hotels", { name: "Grand Plaza", location: "New York" });
    console.log(`  Created: ${hotel.name} (ID: ${hotel.id})`);

    console.log("\n=== 2. Add Rooms ===");
    const room101 = await post(`/hotels/${hotel.id}/rooms`, {
        roomNumber: "101", type: "SINGLE", rate: 100, capacity: 1,
    });
    const room201 = await post(`/hotels/${hotel.id}/rooms`, {
        roomNumber: "201", type: "DOUBLE", rate: 180, capacity: 2,
    });
    const room301 = await post(`/hotels/${hotel.id}/rooms`, {
        roomNumber: "301", type: "SUITE", rate: 350, capacity: 4,
    });
    console.log(`  Added: 101 (Single), 201 (Double), 301 (Suite)`);

    console.log("\n=== 3. Add Staff ===");
    const staff = await post(`/hotels/${hotel.id}/staff`, {
        name: "Bob", role: "HOUSEKEEPING", contactInfo: "bob@hotel.com",
    });
    console.log(`  Added: ${staff.name} (${staff.role})`);

    console.log("\n=== 4. Add Services ===");
    const roomService = await post(`/hotels/${hotel.id}/services`, {
        name: "Room Service", description: "In-room dining", price: 25,
    });
    const laundry = await post(`/hotels/${hotel.id}/services`, {
        name: "Laundry", description: "Wash & iron", price: 15,
    });
    console.log(`  Added: Room Service ($25), Laundry ($15)`);

    console.log("\n=== 5. Create Customer ===");
    const customer = await post("/customers", {
        name: "John Doe", email: "john@email.com", phone: "555-1234",
    });
    console.log(`  Created: ${customer.name} (ID: ${customer.id})`);

    console.log("\n=== 6. Search Available Rooms ===");
    const available = await get(
        `/bookings/search?hotelId=${hotel.id}&checkIn=2026-05-01&checkOut=2026-05-04`
    );
    console.log(`  Available rooms: ${available.map((r) => r.roomNumber).join(", ")}`);

    console.log("\n=== 7. Create Booking ===");
    const booking = await post("/bookings", {
        customerId: customer.id,
        roomId: room201.id,
        checkIn: "2026-05-01",
        checkOut: "2026-05-04",
        guestCount: 2,
    });
    console.log(`  Booking #${booking.id}: Room 201, Status: ${booking.status}`);

    console.log("\n=== 8. Make Payment ===");
    const payment = await post(`/bookings/${booking.id}/pay`, {
        method: "CREDIT_CARD",
    });
    console.log(`  Payment #${payment.id}: $${payment.amount} - ${payment.status}`);

    console.log("\n=== 9. Verify Room No Longer Available ===");
    const availableAfter = await get(
        `/bookings/search?hotelId=${hotel.id}&checkIn=2026-05-01&checkOut=2026-05-04`
    );
    console.log(`  Available rooms: ${availableAfter.map((r) => r.roomNumber).join(", ")}`);
    console.log(`  (Room 201 is gone)`);

    console.log("\n=== 10. Check In ===");
    const checkedIn = await post(`/bookings/${booking.id}/checkin`);
    console.log(`  Status: ${checkedIn.status}`);

    console.log("\n=== 11. Request Room Services ===");
    const svcReq1 = await post(`/bookings/${booking.id}/services`, {
        serviceId: roomService.id, staffId: staff.id,
    });
    const svcReq2 = await post(`/bookings/${booking.id}/services`, {
        serviceId: laundry.id, staffId: staff.id,
    });
    console.log(`  Requested: Room Service (#${svcReq1.id}), Laundry (#${svcReq2.id})`);

    await post(`/bookings/services/${svcReq1.id}/complete`);
    await post(`/bookings/services/${svcReq2.id}/complete`);
    console.log(`  Both completed`);

    console.log("\n=== 12. Check Out ===");
    const checkOutResult = await post(`/bookings/${booking.id}/checkout`);
    console.log(`  Status: ${checkOutResult.booking.status}`);
    console.log(`  Service charges: $${checkOutResult.serviceCharges}`);

    console.log("\n=== 13. Leave Review ===");
    const review = await post("/reviews", {
        customerId: customer.id,
        hotelId: hotel.id,
        rating: 4,
        comment: "Great stay, loved the room service!",
    });
    console.log(`  Review: ${review.rating}/5 - "${review.comment}"`);

    const hotelReviews = await get(`/reviews/hotel/${hotel.id}`);
    console.log(`  Average rating: ${hotelReviews.averageRating}`);

    console.log("\n=== 14. Cancellation Flow ===");
    const customer2 = await post("/customers", {
        name: "Jane Smith", email: "jane@email.com", phone: "555-5678",
    });
    const booking2 = await post("/bookings", {
        customerId: customer2.id, roomId: room301.id,
        checkIn: "2026-06-01", checkOut: "2026-06-03", guestCount: 3,
    });
    await post(`/bookings/${booking2.id}/pay`, { method: "UPI" });
    const cancelResult = await post(`/bookings/${booking2.id}/cancel`);
    console.log(`  Booking status: ${cancelResult.booking.status}`);
    console.log(`  Refund: $${cancelResult.refundResult.refundAmount} (${cancelResult.refundResult.policy})`);

    console.log("\n=== 15. Overlapping Booking Prevention ===");
    const booking3 = await post("/bookings", {
        customerId: customer.id, roomId: room101.id,
        checkIn: "2026-07-01", checkOut: "2026-07-05", guestCount: 1,
    });
    await post(`/bookings/${booking3.id}/pay`, { method: "CASH" });
    const overlap = await post("/bookings", {
        customerId: customer.id, roomId: room101.id,
        checkIn: "2026-07-03", checkOut: "2026-07-07", guestCount: 1,
    });
    console.log(`  Overlap blocked: ${overlap.error || "NOT BLOCKED (bug)"}`);

    console.log("\n=== 16. Capacity Check ===");
    const overCapacity = await post("/bookings", {
        customerId: customer.id, roomId: room101.id,
        checkIn: "2026-08-01", checkOut: "2026-08-03", guestCount: 5,
    });
    console.log(`  Capacity blocked: ${overCapacity.error || "NOT BLOCKED (bug)"}`);

    console.log("\n=== 17. Booking History ===");
    const history = await get(`/bookings/customer/${customer.id}`);
    history.forEach((b) =>
        console.log(`  Booking #${b.id}: Room ${b.roomId} | ${b.status}`)
    );

    console.log("\nDone!");
}

seed().catch(console.error);
