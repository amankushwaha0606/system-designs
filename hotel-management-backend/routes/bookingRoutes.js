const express = require("express");
const wrap = require("../middleware/asyncHandler");

function createBookingRoutes(bookingController) {
    const router = express.Router();

    // CRUD
    router.post("/", wrap((req, res) => bookingController.createBooking(req, res)));
    router.get("/search", wrap((req, res) => bookingController.searchAvailableRooms(req, res)));
    router.get("/customer/:customerId", wrap((req, res) => bookingController.getBookingsByCustomer(req, res)));
    router.get("/:id", wrap((req, res) => bookingController.getBooking(req, res)));

    // Booking lifecycle
    router.post("/:id/pay", wrap((req, res) => bookingController.makePayment(req, res)));
    router.post("/:id/cancel", wrap((req, res) => bookingController.cancelBooking(req, res)));
    router.post("/:id/checkin", wrap((req, res) => bookingController.checkIn(req, res)));
    router.post("/:id/checkout", wrap((req, res) => bookingController.checkOut(req, res)));

    // Room services
    router.post("/:id/services", wrap((req, res) => bookingController.requestService(req, res)));
    router.post("/services/:requestId/complete", wrap((req, res) => bookingController.completeService(req, res)));

    return router;
}

module.exports = createBookingRoutes;
