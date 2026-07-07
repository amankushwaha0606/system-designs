const { ServiceRequestStatus } = require("../enums");

class ServiceRequest {
    constructor(id, serviceId, bookingId, staffId) {
        this.id = id;
        this.serviceId = serviceId;
        this.bookingId = bookingId;
        this.staffId = staffId;
        this.status = ServiceRequestStatus.REQUESTED;
        this.requestedAt = new Date();
        this.completedAt = null;
    }
}

module.exports = ServiceRequest;
