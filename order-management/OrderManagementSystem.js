import Product from "./Product.js";
import Order from "./Order.js";
import OrderItem from "./OrderItem.js";
import { ORDER_STATUS } from "./enum/ORDER_STATUS.js";

export default class OrderManagementSystem {
    constructor() {
        this.products = new Map();
        this.orders = new Map();
    }

    // --- Product Management ---

    addProduct(productId, quantity, price) {
        if (quantity <= 0) throw new Error("Quantity must be greater than zero.");
        if (this.products.has(productId)) {
            this.products.get(productId).addStock(quantity);
        } else {
            this.products.set(productId, new Product(productId, quantity, price));
        }
    }

    getProduct(productId) {
        if (!this.products.has(productId)) {
            throw new Error(`Product ${productId} not found.`);
        }
        return this.products.get(productId);
    }

    // --- Order Creation ---

    createOrder(orderId, items) {
        if (this.orders.has(orderId)) {
            throw new Error(`Order ${orderId} already exists.`);
        }
        if (!items || items.length === 0) {
            throw new Error("Order must contain at least one item.");
        }

        // Phase 1: Validate all items (fail fast, no side effects)
        for (const { productId, quantity } of items) {
            const product = this.getProduct(productId);
            if (!product.hasStock(quantity)) {
                throw new Error(
                    `Insufficient stock for product ${productId}. ` +
                    `Requested: ${quantity}, Available: ${product.quantity}`
                );
            }
        }

        // Phase 2: Deduct inventory and build order items with price snapshot
        const orderItems = [];
        for (const { productId, quantity } of items) {
            const product = this.products.get(productId);
            product.removeStock(quantity);
            orderItems.push(new OrderItem(productId, quantity, product.price));
        }

        // Phase 3: Create and store order
        const order = new Order(orderId, orderItems);
        this.orders.set(orderId, order);
        return order;
    }

    // --- Order Lifecycle ---

    confirmOrder(orderId) {
        const order = this.getOrder(orderId);
        order.transitionTo(ORDER_STATUS.CONFIRMED);
        return order;
    }

    cancelOrder(orderId) {
        const order = this.getOrder(orderId);
        order.transitionTo(ORDER_STATUS.CANCELED);

        // Rollback: restore inventory for each item
        for (const item of order.items) {
            this.products.get(item.productId).addStock(item.quantity);
        }
        return order;
    }

    shipOrder(orderId) {
        const order = this.getOrder(orderId);
        order.transitionTo(ORDER_STATUS.SHIPPED);
        return order;
    }

    deliverOrder(orderId) {
        const order = this.getOrder(orderId);
        order.transitionTo(ORDER_STATUS.DELIVERED);
        return order;
    }

    // --- Queries ---

    getOrder(orderId) {
        if (!this.orders.has(orderId)) {
            throw new Error(`Order ${orderId} not found.`);
        }
        return this.orders.get(orderId);
    }

    getOrdersByStatus(status) {
        const results = [];
        for (const order of this.orders.values()) {
            if (order.orderStatus === status) {
                results.push(order);
            }
        }
        return results;
    }
}
