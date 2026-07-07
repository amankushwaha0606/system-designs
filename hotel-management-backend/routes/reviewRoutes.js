const express = require("express");
const wrap = require("../middleware/asyncHandler");

function createReviewRoutes(reviewController) {
    const router = express.Router();

    router.post("/", wrap((req, res) => reviewController.leaveReview(req, res)));
    router.get("/hotel/:hotelId", wrap((req, res) => reviewController.getReviewsByHotel(req, res)));

    return router;
}

module.exports = createReviewRoutes;
