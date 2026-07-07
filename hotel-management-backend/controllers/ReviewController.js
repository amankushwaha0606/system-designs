class ReviewController {
    constructor(reviewService) {
        this.reviewService = reviewService;
    }

    // POST /reviews
    leaveReview(req, res) {
        const { customerId, hotelId, rating, comment } = req.body;
        const review = this.reviewService.leaveReview(customerId, hotelId, rating, comment);
        res.status(201).json(review);
    }

    // GET /reviews/hotel/:hotelId
    getReviewsByHotel(req, res) {
        const hotelId = Number(req.params.hotelId);
        const reviews = this.reviewService.getReviewsByHotel(hotelId);
        const averageRating = this.reviewService.getAverageRating(hotelId);
        res.json({ reviews, averageRating });
    }
}

module.exports = ReviewController;
