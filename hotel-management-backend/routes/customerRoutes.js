const express = require("express");
const wrap = require("../middleware/asyncHandler");

function createCustomerRoutes(customerController) {
    const router = express.Router();

    router.post("/", wrap((req, res) => customerController.createCustomer(req, res)));
    router.get("/", wrap((req, res) => customerController.getAllCustomers(req, res)));
    router.get("/:id", wrap((req, res) => customerController.getCustomer(req, res)));

    return router;
}

module.exports = createCustomerRoutes;
