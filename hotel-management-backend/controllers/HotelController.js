class HotelController {
    constructor(hotelService) {
        this.hotelService = hotelService;
    }

    createHotel(req, res) {
        const { name, location } = req.body;
        const hotel = this.hotelService.createHotel(name, location);
        res.status(201).json(hotel);
    }

    getAllHotels(req, res) {
        const hotels = this.hotelService.getAllHotels();
        res.json(hotels);
    }

    getHotel(req, res) {
        const hotel = this.hotelService.getHotel(Number(req.params.id));
        res.json(hotel);
    }

    addRoom(req, res) {
        const hotelId = Number(req.params.hotelId);
        const { roomNumber, type, rate, capacity } = req.body;
        const room = this.hotelService.addRoom(hotelId, roomNumber, type, rate, capacity);
        res.status(201).json(room);
    }

    getRooms(req, res) {
        const rooms = this.hotelService.getRoomsByHotel(Number(req.params.hotelId));
        res.json(rooms);
    }

    addStaff(req, res) {
        const hotelId = Number(req.params.hotelId);
        const { name, role, contactInfo } = req.body;
        const staff = this.hotelService.addStaff(hotelId, name, role, contactInfo);
        res.status(201).json(staff);
    }

    getStaff(req, res) {
        const staff = this.hotelService.getStaffByHotel(Number(req.params.hotelId));
        res.json(staff);
    }

    addService(req, res) {
        const hotelId = Number(req.params.hotelId);
        const { name, description, price } = req.body;
        const service = this.hotelService.addService(hotelId, name, description, price);
        res.status(201).json(service);
    }

    getServices(req, res) {
        const services = this.hotelService.getServicesByHotel(Number(req.params.hotelId));
        res.json(services);
    }
}

module.exports = HotelController;
