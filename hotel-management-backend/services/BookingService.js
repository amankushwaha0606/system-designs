const Booking = require("../models/Booking");
const { BookingStatus } = require("../enums");

class BookingService {
    constructor(bookingRepo, roomRepo, customerRepo) {
        this.bookingRepo = bookingRepo;
        this.roomRepo = roomRepo;
        this.customerRepo = customerRepo;
    }

    createBooking(customerId, roomId, checkIn, checkOut, guestCount) {
        const customer = this.customerRepo.findById(customerId);
        if (!customer) throw new Error(`Customer ${customerId} not found.`);

        const room = this.roomRepo.findById(roomId);
        if (!room) throw new Error(`Room ${roomId} not found.`);

        if (guestCount > room.capacity) {
            throw new Error(
                `Room capacity is ${room.capacity}, but ${guestCount} guests requested.`
            );
        }

        if (!this.isRoomAvailable(roomId, checkIn, checkOut)) {
            throw new Error(`Room ${roomId} is not available for the requested dates.`);
        }

        const booking = new Booking(
            this.bookingRepo.generateId(),
            customerId,
            roomId,
            checkIn,
            checkOut,
            guestCount
        );
        return this.bookingRepo.save(booking);
    }

    confirmBooking(bookingId) {
        const booking = this._getBooking(bookingId);
        if (booking.status !== BookingStatus.PENDING) {
            throw new Error(`Booking ${bookingId} is not in PENDING state.`);
        }
        booking.status = BookingStatus.CONFIRMED;
        return this.bookingRepo.save(booking);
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
        return this.bookingRepo.save(booking);
    }

    checkIn(bookingId) {
        const booking = this._getBooking(bookingId);
        if (booking.status !== BookingStatus.CONFIRMED) {
            throw new Error(
                `Booking ${bookingId} must be CONFIRMED before check-in. Current: ${booking.status}`
            );
        }
        booking.status = BookingStatus.CHECKED_IN;
        return this.bookingRepo.save(booking);
    }

    checkOut(bookingId) {
        const booking = this._getBooking(bookingId);
        if (booking.status !== BookingStatus.CHECKED_IN) {
            throw new Error(`Booking ${bookingId} is not checked in.`);
        }
        booking.status = BookingStatus.CHECKED_OUT;
        return this.bookingRepo.save(booking);
    }

    isRoomAvailable(roomId, checkIn, checkOut) {
        const overlapping = this.bookingRepo.findOverlapping(roomId, checkIn, checkOut);
        return overlapping.length === 0;
    }

    searchAvailableRooms(hotelId, checkIn, checkOut, type, maxRate) {
        const rooms = this.roomRepo.findByHotelFiltered(hotelId, type, maxRate);
        return rooms.filter((room) =>
            this.isRoomAvailable(room.id, checkIn, checkOut)
        );
    }

    getBooking(bookingId) {
        return this._getBooking(bookingId);
    }

    getBookingsByCustomer(customerId) {
        return this.bookingRepo.findByCustomerId(customerId);
    }

    _getBooking(bookingId) {
        const booking = this.bookingRepo.findById(bookingId);
        if (!booking) throw new Error(`Booking ${bookingId} not found.`);
        return booking;
    }
}

module.exports = BookingService;
