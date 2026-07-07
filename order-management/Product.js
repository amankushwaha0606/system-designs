export default class Product {
    constructor(productId, quantity, price) {
        if (!productId) throw new Error("Product ID is required.");
        if (quantity < 0) throw new Error("Quantity cannot be negative.");
        if (price == null || price < 0) throw new Error("Price must be non-negative.");

        this.productId = productId;
        this.quantity = quantity;
        this.price = price;
    }

    addStock(quantity) {
        if (quantity <= 0) throw new Error("Quantity to add must be positive.");
        this.quantity += quantity;
    }

    removeStock(quantity) {
        if (quantity <= 0) throw new Error("Quantity to remove must be positive.");
        if (quantity > this.quantity) {
            throw new Error(
                `Insufficient stock for product ${this.productId}. ` +
                `Requested: ${quantity}, Available: ${this.quantity}`
            );
        }
        this.quantity -= quantity;
    }

    hasStock(quantity) {
        return this.quantity >= quantity;
    }
}
