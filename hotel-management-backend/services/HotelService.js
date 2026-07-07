const Hotel = require("../models/Hotel");
const Room = require("../models/Room");
const Staff = require("../models/Staff");
const Service = require("../models/Service");

class HotelService {
    constructor(hotelRepo, roomRepo, staffRepo, serviceRepo) {
        this.hotelRepo = hotelRepo;
        this.roomRepo = roomRepo;
        this.staffRepo = staffRepo;
        this.serviceRepo = serviceRepo;
    }

    createHotel(name, location) {
        const hotel = new Hotel(this.hotelRepo.generateId(), name, location);
        return this.hotelRepo.save(hotel);
    }

    getHotel(hotelId) {
        const hotel = this.hotelRepo.findById(hotelId);
        if (!hotel) throw new Error(`Hotel ${hotelId} not found.`);
        return hotel;
    }

    getAllHotels() {
        return this.hotelRepo.findAll();
    }

    addRoom(hotelId, roomNumber, type, rate, capacity) {
        this.getHotel(hotelId); // validate hotel exists
        const room = new Room(
            this.roomRepo.generateId(),
            hotelId,
            roomNumber,
            type,
            rate,
            capacity
        );
        return this.roomRepo.save(room);
    }

    getRoomsByHotel(hotelId) {
        return this.roomRepo.findByHotelId(hotelId);
    }

    getRoom(roomId) {
        const room = this.roomRepo.findById(roomId);
        if (!room) throw new Error(`Room ${roomId} not found.`);
        return room;
    }

    addStaff(hotelId, name, role, contactInfo) {
        this.getHotel(hotelId);
        const staff = new Staff(
            this.staffRepo.generateId(),
            hotelId,
            name,
            role,
            contactInfo
        );
        return this.staffRepo.save(staff);
    }

    getStaffByHotel(hotelId) {
        return this.staffRepo.findByHotelId(hotelId);
    }

    addService(hotelId, name, description, price) {
        this.getHotel(hotelId);
        const service = new Service(
            this.serviceRepo.generateId(),
            hotelId,
            name,
            description,
            price
        );
        return this.serviceRepo.save(service);
    }

    getServicesByHotel(hotelId) {
        return this.serviceRepo.findByHotelId(hotelId);
    }

    getService(serviceId) {
        const service = this.serviceRepo.findById(serviceId);
        if (!service) throw new Error(`Service ${serviceId} not found.`);
        return service;
    }
}

module.exports = HotelService;
