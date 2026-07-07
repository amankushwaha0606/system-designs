const Review = require("../entities/Review");

class ReviewManager {
    constructor() {
        this.reviews = new Map(); // review_id -> Review
        this.nextId = 1;
    }

    leaveReview(customerId, hotelId, rating, comment, bookings) {
        // Validate: customer must have a checked-out booking at this hotel
        const hasStayed = bookings.some(
            (b) =>
                b.customerId === customerId &&
                b.status === "CHECKED_OUT"
        );
        if (!hasStayed) {
            throw new Error(
                "Customer must have a completed stay to leave a review."
            );
        }

        if (rating < 1 || rating > 5) {
            throw new Error("Rating must be between 1 and 5.");
        }

        const review = new Review(
            this.nextId++,
            customerId,
            hotelId,
            rating,
            comment
        );
        this.reviews.set(review.id, review);
        return review;
    }

    getReviewsByHotel(hotelId) {
        return [...this.reviews.values()].filter(
            (r) => r.hotelId === hotelId
        );
    }

    getAverageRating(hotelId) {
        const hotelReviews = this.getReviewsByHotel(hotelId);
        if (hotelReviews.length === 0) return 0;
        const sum = hotelReviews.reduce((acc, r) => acc + r.rating, 0);
        return sum / hotelReviews.length;
    }
}

module.exports = ReviewManager;
