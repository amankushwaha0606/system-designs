class CustomerController {
    constructor(customerService) {
        this.customerService = customerService;
    }

    createCustomer(req, res) {
        const { name, email, phone } = req.body;
        const customer = this.customerService.createCustomer(name, email, phone);
        res.status(201).json(customer);
    }

    getCustomer(req, res) {
        const customer = this.customerService.getCustomer(Number(req.params.id));
        res.json(customer);
    }

    getAllCustomers(req, res) {
        const customers = this.customerService.getAllCustomers();
        res.json(customers);
    }
}

module.exports = CustomerController;
