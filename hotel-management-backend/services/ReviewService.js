const Review = require("../models/Review");
const { BookingStatus } = require("../enums");

class ReviewService {
    constructor(reviewRepo, bookingRepo) {
        this.reviewRepo = reviewRepo;
        this.bookingRepo = bookingRepo;
    }

    leaveReview(customerId, hotelId, rating, comment) {
        if (rating < 1 || rating > 5) {
            throw new Error("Rating must be between 1 and 5.");
        }

        const bookings = this.bookingRepo.findByCustomerId(customerId);
        const hasStayed = bookings.some(
            (b) => b.status === BookingStatus.CHECKED_OUT
        );
        if (!hasStayed) {
            throw new Error("Customer must have a completed stay to leave a review.");
        }

        const review = new Review(
            this.reviewRepo.generateId(),
            customerId,
            hotelId,
            rating,
            comment
        );
        return this.reviewRepo.save(review);
    }

    getReviewsByHotel(hotelId) {
        return this.reviewRepo.findByHotelId(hotelId);
    }

    getAverageRating(hotelId) {
        const reviews = this.getReviewsByHotel(hotelId);
        if (reviews.length === 0) return 0;
        const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
        return sum / reviews.length;
    }
}

module.exports = ReviewService;
