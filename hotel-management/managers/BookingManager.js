const Booking = require("../entities/Booking");
const { BookingStatus } = require("../enums");

class BookingManager {
    constructor() {
        this.bookings = new Map(); // booking_id -> Booking
        this.nextId = 1;
    }

    createBooking(customerId, roomId, checkIn, checkOut, guestCount, room) {
        // Validate room capacity
        if (guestCount > room.capacity) {
            throw new Error(
                `Room capacity is ${room.capacity}, but ${guestCount} guests requested.`
            );
        }

        // Check availability
        if (!this.isRoomAvailable(roomId, checkIn, checkOut)) {
            throw new Error(`Room ${roomId} is not available for the requested dates.`);
        }

        const booking = new Booking(
            this.nextId++,
            customerId,
            roomId,
            checkIn,
            checkOut,
            guestCount
        );
        this.bookings.set(booking.id, booking);
        return booking;
    }

    confirmBooking(bookingId) {
        const booking = this._getBooking(bookingId);
        if (booking.status !== BookingStatus.PENDING) {
            throw new Error(`Booking ${bookingId} is not in PENDING state.`);
        }
        booking.status = BookingStatus.CONFIRMED;
        return booking;
    }

    cancelBooking(bookingId) {
        const booking = this._getBooking(bookingId);
        if (
            booking.status === BookingStatus.CHECKED_OUT ||
            booking.status === BookingStatus.CANCELLED
        ) {
            throw new Error(`Booking ${bookingId} cannot be cancelled.`);
        }
        booking.status = BookingStatus.CANCELLED;
        return booking;
    }

    checkIn(bookingId) {
        const booking = this._getBooking(bookingId);
        if (booking.status !== BookingStatus.CONFIRMED) {
            throw new Error(
                `Booking ${bookingId} must be CONFIRMED before check-in. Current: ${booking.status}`
            );
        }
        booking.status = BookingStatus.CHECKED_IN;
        return booking;
    }

    checkOut(bookingId) {
        const booking = this._getBooking(bookingId);
        if (booking.status !== BookingStatus.CHECKED_IN) {
            throw new Error(`Booking ${bookingId} is not checked in.`);
        }
        booking.status = BookingStatus.CHECKED_OUT;
        return booking;
    }

    // Core date overlap logic: two ranges overlap if start1 < end2 AND start2 < end1
    isRoomAvailable(roomId, checkIn, checkOut) {
        const requestedIn = new Date(checkIn);
        const requestedOut = new Date(checkOut);

        for (const booking of this.bookings.values()) {
            if (booking.roomId !== roomId) continue;
            if (
                booking.status === BookingStatus.CANCELLED ||
                booking.status === BookingStatus.CHECKED_OUT
            ) {
                continue;
            }
            // Overlap check
            if (booking.checkIn < requestedOut && requestedIn < booking.checkOut) {
                return false;
            }
        }
        return true;
    }

    searchAvailableRooms(hotel, checkIn, checkOut, type, maxRate) {
        const available = [];
        for (const room of hotel.rooms.values()) {
            if (type && room.type !== type) continue;
            if (maxRate && room.rate > maxRate) continue;
            if (this.isRoomAvailable(room.id, checkIn, checkOut)) {
                available.push(room);
            }
        }
        return available;
    }

    getBookingsByCustomer(customerId) {
        return [...this.bookings.values()].filter(
            (b) => b.customerId === customerId
        );
    }

    getBooking(bookingId) {
        return this._getBooking(bookingId);
    }

    _getBooking(bookingId) {
        const booking = this.bookings.get(bookingId);
        if (!booking) {
            throw new Error(`Booking ${bookingId} not found.`);
        }
        return booking;
    }
}

module.exports = BookingManager;
