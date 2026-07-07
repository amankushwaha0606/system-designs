const ServiceRequest = require("../models/ServiceRequest");
const { ServiceRequestStatus } = require("../enums");

class ServiceRequestService {
    constructor(serviceRequestRepo, serviceRepo) {
        this.serviceRequestRepo = serviceRequestRepo;
        this.serviceRepo = serviceRepo;
    }

    requestService(serviceId, bookingId, staffId) {
        const service = this.serviceRepo.findById(serviceId);
        if (!service) throw new Error(`Service ${serviceId} not found.`);

        const request = new ServiceRequest(
            this.serviceRequestRepo.generateId(),
            serviceId,
            bookingId,
            staffId
        );
        return this.serviceRequestRepo.save(request);
    }

    completeService(requestId) {
        const request = this.serviceRequestRepo.findById(requestId);
        if (!request) throw new Error(`Service request ${requestId} not found.`);
        if (request.status === ServiceRequestStatus.COMPLETED) {
            throw new Error(`Service request ${requestId} is already completed.`);
        }
        request.status = ServiceRequestStatus.COMPLETED;
        request.completedAt = new Date();
        return this.serviceRequestRepo.save(request);
    }

    getServicesByBooking(bookingId) {
        return this.serviceRequestRepo.findByBookingId(bookingId);
    }

    calculateServiceCharges(bookingId) {
        const requests = this.getServicesByBooking(bookingId);
        let total = 0;
        for (const req of requests) {
            const service = this.serviceRepo.findById(req.serviceId);
            if (service) total += service.price;
        }
        return total;
    }
}

module.exports = ServiceRequestService;
