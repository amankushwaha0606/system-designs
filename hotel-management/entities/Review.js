class Review {
    constructor(id, customerId, hotelId, rating, comment) {
        this.id = id;
        this.customerId = customerId;
        this.hotelId = hotelId;
        this.rating = rating;     // 1-5
        this.comment = comment;
        this.createdAt = new Date();
    }
}

module.exports = Review;
