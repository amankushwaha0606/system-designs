const Customer = require("../models/Customer");

class CustomerService {
    constructor(customerRepo) {
        this.customerRepo = customerRepo;
    }

    createCustomer(name, email, phone) {
        const existing = this.customerRepo.findByEmail(email);
        if (existing) throw new Error(`Customer with email ${email} already exists.`);

        const customer = new Customer(
            this.customerRepo.generateId(),
            name,
            email,
            phone
        );
        return this.customerRepo.save(customer);
    }

    getCustomer(customerId) {
        const customer = this.customerRepo.findById(customerId);
        if (!customer) throw new Error(`Customer ${customerId} not found.`);
        return customer;
    }

    getAllCustomers() {
        return this.customerRepo.findAll();
    }
}

module.exports = CustomerService;
