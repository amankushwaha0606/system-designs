class Hotel {
    constructor(id, name, location) {
        this.id = id;
        this.name = name;
        this.location = location;
        this.createdAt = new Date();
    }
}

module.exports = Hotel;
