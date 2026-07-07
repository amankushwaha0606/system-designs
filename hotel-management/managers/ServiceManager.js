const ServiceRequest = require("../entities/ServiceRequest");
const { ServiceRequestStatus } = require("../enums");

class ServiceManager {
    constructor() {
        this.serviceRequests = new Map(); // request_id -> ServiceRequest
        this.nextId = 1;
    }

    requestService(serviceId, bookingId, staffId) {
        const request = new ServiceRequest(
            this.nextId++,
            serviceId,
            bookingId,
            staffId
        );
        this.serviceRequests.set(request.id, request);
        return request;
    }

    completeService(requestId) {
        const request = this._getRequest(requestId);
        if (request.status === ServiceRequestStatus.COMPLETED) {
            throw new Error(`Service request ${requestId} is already completed.`);
        }
        request.status = ServiceRequestStatus.COMPLETED;
        request.completedAt = new Date();
        return request;
    }

    getServicesByBooking(bookingId) {
        return [...this.serviceRequests.values()].filter(
            (r) => r.bookingId === bookingId
        );
    }

    // Calculate total service charges for a booking
    calculateServiceCharges(bookingId, servicesMap) {
        const requests = this.getServicesByBooking(bookingId);
        let total = 0;
        for (const req of requests) {
            const service = servicesMap.get(req.serviceId);
            if (service) total += service.price;
        }
        return total;
    }

    _getRequest(requestId) {
        const request = this.serviceRequests.get(requestId);
        if (!request) {
            throw new Error(`Service request ${requestId} not found.`);
        }
        return request;
    }
}

module.exports = ServiceManager;
