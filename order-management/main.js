import OrderManagementSystem from "./OrderManagementSystem.js";
import { ORDER_STATUS } from "./enum/ORDER_STATUS.js";

const system = new OrderManagementSystem();

console.log("=== Stocking Products ===");
system.addProduct("sku-1", 10, 25); // 10 units @ $25
system.addProduct("sku-2", 5, 60); // 5 units @ $60
console.log("Stocked sku-1 (10 @ $25) and sku-2 (5 @ $60)");

console.log("\n=== Creating an Order ===");
const order = system.createOrder("order-1", [
    { productId: "sku-1", quantity: 2 },
    { productId: "sku-2", quantity: 1 },
]);
console.log(`Order ${order.orderId} created, total: $${order.getOrderTotal()}`);
console.log(`Remaining sku-1 stock: ${system.getProduct("sku-1").quantity}`);

console.log("\n=== Order Lifecycle ===");
system.confirmOrder(order.orderId);
system.shipOrder(order.orderId);
system.deliverOrder(order.orderId);
console.log(`Order status: ${system.getOrder(order.orderId).orderStatus}`);

console.log("\n=== Invalid Transition Rejected ===");
try {
    system.cancelOrder(order.orderId); // can't cancel once delivered
} catch (e) {
    console.log(`Correctly blocked: ${e.message}`);
}

console.log("\n=== Cancellation Restocks Inventory ===");
const order2 = system.createOrder("order-2", [{ productId: "sku-1", quantity: 3 }]);
console.log(`Remaining sku-1 stock before cancel: ${system.getProduct("sku-1").quantity}`);
system.cancelOrder(order2.orderId);
console.log(`Remaining sku-1 stock after cancel: ${system.getProduct("sku-1").quantity}`);

console.log("\n=== Query by Status ===");
console.log(`Delivered orders: ${system.getOrdersByStatus(ORDER_STATUS.DELIVERED).map((o) => o.orderId)}`);
console.log(`Canceled orders: ${system.getOrdersByStatus(ORDER_STATUS.CANCELED).map((o) => o.orderId)}`);

console.log("\nDone!");
