const BaseRepository = require("./BaseRepository");

class CustomerRepository extends BaseRepository {
    findByEmail(email) {
        return this.findBy((c) => c.email === email)[0] || null;
    }
}

module.exports = CustomerRepository;
