class BookingController {
    constructor(bookingService, paymentService, notificationService, customerService, hotelService, serviceRequestService) {
        this.bookingService = bookingService;
        this.paymentService = paymentService;
        this.notificationService = notificationService;
        this.customerService = customerService;
        this.hotelService = hotelService;
        this.serviceRequestService = serviceRequestService;
    }

    // POST /bookings
    createBooking(req, res) {
        const { customerId, roomId, checkIn, checkOut, guestCount } = req.body;
        const booking = this.bookingService.createBooking(
            customerId, roomId, checkIn, checkOut, guestCount
        );
        const customer = this.customerService.getCustomer(customerId);
        this.notificationService.emit("booking_created", booking, customer);
        res.status(201).json(booking);
    }

    // GET /bookings/:id
    getBooking(req, res) {
        const booking = this.bookingService.getBooking(Number(req.params.id));
        res.json(booking);
    }

    // GET /bookings/customer/:customerId
    getBookingsByCustomer(req, res) {
        const bookings = this.bookingService.getBookingsByCustomer(
            Number(req.params.customerId)
        );
        res.json(bookings);
    }

    // GET /bookings/search?hotelId=1&checkIn=2026-05-01&checkOut=2026-05-04&type=DOUBLE&maxRate=200
    searchAvailableRooms(req, res) {
        const { hotelId, checkIn, checkOut, type, maxRate } = req.query;
        const rooms = this.bookingService.searchAvailableRooms(
            Number(hotelId), checkIn, checkOut, type, maxRate ? Number(maxRate) : undefined
        );
        res.json(rooms);
    }

    // POST /bookings/:id/pay
    makePayment(req, res) {
        const bookingId = Number(req.params.id);
        const { method } = req.body;
        const booking = this.bookingService.getBooking(bookingId);
        const room = this.hotelService.getRoom(booking.roomId);
        const customer = this.customerService.getCustomer(booking.customerId);

        const amount = room.rate * booking.getNights();
        const payment = this.paymentService.makePayment(bookingId, amount, method);
        booking.paymentId = payment.id;

        this.bookingService.confirmBooking(bookingId);
        this.notificationService.emit("payment_success", booking, customer, payment);

        res.status(201).json(payment);
    }

    // POST /bookings/:id/cancel
    cancelBooking(req, res) {
        const bookingId = Number(req.params.id);
        const booking = this.bookingService.getBooking(bookingId);
        const customer = this.customerService.getCustomer(booking.customerId);

        let refundResult = null;
        if (booking.paymentId) {
            refundResult = this.paymentService.refundPayment(booking.paymentId, booking);
            if (refundResult.refundAmount > 0) {
                this.notificationService.emit(
                    "refund_processed", booking, customer, refundResult.refundAmount
                );
            }
        }

        this.bookingService.cancelBooking(bookingId);
        this.notificationService.emit("booking_cancelled", booking, customer);

        res.json({ booking, refundResult });
    }

    // POST /bookings/:id/checkin
    checkIn(req, res) {
        const booking = this.bookingService.checkIn(Number(req.params.id));
        res.json(booking);
    }

    // POST /bookings/:id/checkout
    checkOut(req, res) {
        const bookingId = Number(req.params.id);
        const booking = this.bookingService.getBooking(bookingId);
        const serviceCharges = this.serviceRequestService.calculateServiceCharges(bookingId);

        this.bookingService.checkOut(bookingId);
        res.json({ booking, serviceCharges });
    }

    // POST /bookings/:id/services
    requestService(req, res) {
        const bookingId = Number(req.params.id);
        const { serviceId, staffId } = req.body;

        const booking = this.bookingService.getBooking(bookingId);
        if (booking.status !== "CHECKED_IN") {
            throw new Error("Services can only be requested during an active stay.");
        }

        const request = this.serviceRequestService.requestService(serviceId, bookingId, staffId);
        res.status(201).json(request);
    }

    // POST /bookings/services/:requestId/complete
    completeService(req, res) {
        const request = this.serviceRequestService.completeService(
            Number(req.params.requestId)
        );
        res.json(request);
    }
}

module.exports = BookingController;
