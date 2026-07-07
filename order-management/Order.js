import { ORDER_STATUS, VALID_TRANSITIONS } from "./enum/ORDER_STATUS.js";

export default class Order {
    constructor(orderId, items) {
        if (!orderId) throw new Error("Order ID is required.");
        if (!items || items.length === 0) throw new Error("Order must have at least one item.");

        this.orderId = orderId;
        this.items = items;
        this.orderStatus = ORDER_STATUS.CREATED;
        this.createdAt = new Date();
        this.updatedAt = new Date();
        this.statusHistory = [
            { status: ORDER_STATUS.CREATED, timestamp: new Date() }
        ];
    }

    transitionTo(newStatus) {
        const allowed = VALID_TRANSITIONS[this.orderStatus];
        if (!allowed || !allowed.includes(newStatus)) {
            throw new Error(
                `Invalid transition: ${this.orderStatus} -> ${newStatus}`
            );
        }
        this.orderStatus = newStatus;
        this.updatedAt = new Date();
        this.statusHistory.push({ status: newStatus, timestamp: new Date() });
    }

    getOrderTotal() {
        return this.items.reduce((sum, item) => sum + item.getLineTotal(), 0);
    }
}
