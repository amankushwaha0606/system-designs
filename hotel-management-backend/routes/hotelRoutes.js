const express = require("express");
const wrap = require("../middleware/asyncHandler");

function createHotelRoutes(hotelController) {
    const router = express.Router();

    router.post("/", wrap((req, res) => hotelController.createHotel(req, res)));
    router.get("/", wrap((req, res) => hotelController.getAllHotels(req, res)));
    router.get("/:id", wrap((req, res) => hotelController.getHotel(req, res)));

    // Rooms
    router.post("/:hotelId/rooms", wrap((req, res) => hotelController.addRoom(req, res)));
    router.get("/:hotelId/rooms", wrap((req, res) => hotelController.getRooms(req, res)));

    // Staff
    router.post("/:hotelId/staff", wrap((req, res) => hotelController.addStaff(req, res)));
    router.get("/:hotelId/staff", wrap((req, res) => hotelController.getStaff(req, res)));

    // Services
    router.post("/:hotelId/services", wrap((req, res) => hotelController.addService(req, res)));
    router.get("/:hotelId/services", wrap((req, res) => hotelController.getServices(req, res)));

    return router;
}

module.exports = createHotelRoutes;
