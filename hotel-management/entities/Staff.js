class Staff {
    constructor(id, hotelId, name, role, contactInfo) {
        this.id = id;
        this.hotelId = hotelId;
        this.name = name;
        this.role = role;         // StaffRole enum
        this.contactInfo = contactInfo;
    }
}

module.exports = Staff;
