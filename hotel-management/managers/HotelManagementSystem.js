const Hotel = require("../entities/Hotel");
const Room = require("../entities/Room");
const Customer = require("../entities/Customer");
const Staff = require("../entities/Staff");
const Service = require("../entities/Service");

const BookingManager = require("./BookingManager");
const { PaymentManager } = require("./PaymentManager");
const NotificationManager = require("./NotificationManager");
const ServiceManager = require("./ServiceManager");
const ReviewManager = require("./ReviewManager");

// ====== Facade Pattern ======
// Single entry point that delegates to the right manager.

class HotelManagementSystem {
    constructor() {
        this.hotels = new Map();
        this.customers = new Map();
        this.nextHotelId = 1;
        this.nextRoomId = 1;
        this.nextCustomerId = 1;
        this.nextStaffId = 1;
        this.nextServiceId = 1;

        this.bookingManager = new BookingManager();
        this.paymentManager = new PaymentManager();
        this.notificationManager = new NotificationManager();
        this.serviceManager = new ServiceManager();
        this.reviewManager = new ReviewManager();
    }

    // ====== Hotel & Room ======

    createHotel(name, location) {
        const hotel = new Hotel(this.nextHotelId++, name, location);
        this.hotels.set(hotel.id, hotel);
        return hotel;
    }

    addRoom(hotelId, roomNumber, type, rate, capacity) {
        const hotel = this._getHotel(hotelId);
        const room = new Room(
            this.nextRoomId++,
            hotelId,
            roomNumber,
            type,
            rate,
            capacity
        );
        hotel.addRoom(room);
        return room;
    }

    removeRoom(hotelId, roomId) {
        const hotel = this._getHotel(hotelId);
        hotel.removeRoom(roomId);
    }

    // ====== Customer ======

    createCustomer(name, email, phone) {
        const customer = new Customer(this.nextCustomerId++, name, email, phone);
        this.customers.set(customer.id, customer);
        return customer;
    }

    // ====== Staff ======

    addStaff(hotelId, name, role, contactInfo) {
        const hotel = this._getHotel(hotelId);
        const staff = new Staff(this.nextStaffId++, hotelId, name, role, contactInfo);
        hotel.addStaff(staff);
        return staff;
    }

    // ====== Services (definitions) ======

    addService(hotelId, name, description, price) {
        const hotel = this._getHotel(hotelId);
        const service = new Service(this.nextServiceId++, name, description, price);
        hotel.addService(service);
        return service;
    }

    // ====== Booking Flow ======

    searchAvailableRooms(hotelId, checkIn, checkOut, type, maxRate) {
        const hotel = this._getHotel(hotelId);
        return this.bookingManager.searchAvailableRooms(
            hotel,
            checkIn,
            checkOut,
            type,
            maxRate
        );
    }

    createBooking(customerId, roomId, checkIn, checkOut, guestCount) {
        const customer = this._getCustomer(customerId);
        const room = this._getRoomById(roomId);

        const booking = this.bookingManager.createBooking(
            customerId,
            roomId,
            checkIn,
            checkOut,
            guestCount,
            room
        );

        this.notificationManager.emit("booking_created", booking, customer);
        return booking;
    }

    makePayment(bookingId, method) {
        const booking = this.bookingManager.getBooking(bookingId);
        const customer = this._getCustomer(booking.customerId);
        const room = this._getRoomById(booking.roomId);

        const amount = room.rate * booking.getNights();
        const payment = this.paymentManager.makePayment(bookingId, amount, method);

        booking.paymentId = payment.id;
        this.bookingManager.confirmBooking(bookingId);
        this.notificationManager.emit("payment_success", booking, customer, payment);

        return payment;
    }

    cancelBooking(bookingId) {
        const booking = this.bookingManager.getBooking(bookingId);
        const customer = this._getCustomer(booking.customerId);

        // Process refund if payment was made
        let refundResult = null;
        if (booking.paymentId) {
            refundResult = this.paymentManager.refundPayment(
                booking.paymentId,
                booking
            );
            if (refundResult.refundAmount > 0) {
                this.notificationManager.emit(
                    "refund_processed",
                    booking,
                    customer,
                    refundResult.refundAmount
                );
            }
        }

        this.bookingManager.cancelBooking(bookingId);
        this.notificationManager.emit("booking_cancelled", booking, customer);

        return { booking, refundResult };
    }

    checkIn(bookingId) {
        const booking = this.bookingManager.checkIn(bookingId);
        console.log(`  [Check-in] Booking #${bookingId} checked in.`);
        return booking;
    }

    checkOut(bookingId) {
        const booking = this.bookingManager.getBooking(bookingId);
        const room = this._getRoomById(booking.roomId);
        const hotel = this._getHotel(room.hotelId);

        // Calculate extra service charges
        const serviceCharges = this.serviceManager.calculateServiceCharges(
            bookingId,
            hotel.services
        );

        this.bookingManager.checkOut(bookingId);

        console.log(`  [Check-out] Booking #${bookingId} checked out.`);
        if (serviceCharges > 0) {
            console.log(`  [Check-out] Extra service charges: $${serviceCharges}`);
        }

        return { booking, serviceCharges };
    }

    // ====== Room Services ======

    requestService(bookingId, serviceId, staffId) {
        // Validate booking is checked in
        const booking = this.bookingManager.getBooking(bookingId);
        if (booking.status !== "CHECKED_IN") {
            throw new Error("Services can only be requested during an active stay.");
        }
        const request = this.serviceManager.requestService(
            serviceId,
            bookingId,
            staffId
        );
        console.log(`  [Service] Request #${request.id} created for booking #${bookingId}.`);
        return request;
    }

    completeService(requestId) {
        const request = this.serviceManager.completeService(requestId);
        console.log(`  [Service] Request #${requestId} completed.`);
        return request;
    }

    // ====== Reviews ======

    leaveReview(customerId, hotelId, rating, comment) {
        const bookings = this.bookingManager.getBookingsByCustomer(customerId);
        const review = this.reviewManager.leaveReview(
            customerId,
            hotelId,
            rating,
            comment,
            bookings
        );
        return review;
    }

    getHotelReviews(hotelId) {
        return this.reviewManager.getReviewsByHotel(hotelId);
    }

    getHotelRating(hotelId) {
        return this.reviewManager.getAverageRating(hotelId);
    }

    // ====== Lookups ======

    getBookingsByCustomer(customerId) {
        return this.bookingManager.getBookingsByCustomer(customerId);
    }

    getNotificationsByBooking(bookingId) {
        return this.notificationManager.getNotificationsByBooking(bookingId);
    }

    // ====== Private Helpers ======

    _getHotel(hotelId) {
        const hotel = this.hotels.get(hotelId);
        if (!hotel) throw new Error(`Hotel ${hotelId} not found.`);
        return hotel;
    }

    _getCustomer(customerId) {
        const customer = this.customers.get(customerId);
        if (!customer) throw new Error(`Customer ${customerId} not found.`);
        return customer;
    }

    _getRoomById(roomId) {
        for (const hotel of this.hotels.values()) {
            const room = hotel.rooms.get(roomId);
            if (room) return room;
        }
        throw new Error(`Room ${roomId} not found.`);
    }
}

module.exports = HotelManagementSystem;
