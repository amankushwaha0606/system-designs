export default class OrderItem {
    constructor(productId, quantity, pricePerUnit) {
        if (!productId) throw new Error("Product ID is required.");
        if (quantity <= 0) throw new Error("Quantity must be greater than zero.");
        if (pricePerUnit < 0) throw new Error("Price cannot be negative.");

        this.productId = productId;
        this.quantity = quantity;
        this.pricePerUnit = pricePerUnit;
    }

    getLineTotal() {
        return this.quantity * this.pricePerUnit;
    }
}
