const express = require("express");
const errorHandler = require("./middleware/errorHandler");

// ====== Repositories (Data Access Layer) ======
const HotelRepository = require("./repositories/HotelRepository");
const RoomRepository = require("./repositories/RoomRepository");
const CustomerRepository = require("./repositories/CustomerRepository");
const StaffRepository = require("./repositories/StaffRepository");
const ServiceRepository = require("./repositories/ServiceRepository");
const BookingRepository = require("./repositories/BookingRepository");
const PaymentRepository = require("./repositories/PaymentRepository");
const NotificationRepository = require("./repositories/NotificationRepository");
const ServiceRequestRepository = require("./repositories/ServiceRequestRepository");
const ReviewRepository = require("./repositories/ReviewRepository");

// ====== Services (Business Logic Layer) ======
const HotelService = require("./services/HotelService");
const CustomerService = require("./services/CustomerService");
const BookingService = require("./services/BookingService");
const PaymentService = require("./services/PaymentService");
const NotificationService = require("./services/NotificationService");
const ServiceRequestService = require("./services/ServiceRequestService");
const ReviewService = require("./services/ReviewService");

// ====== Controllers (Request Handling) ======
const HotelController = require("./controllers/HotelController");
const CustomerController = require("./controllers/CustomerController");
const BookingController = require("./controllers/BookingController");
const ReviewController = require("./controllers/ReviewController");

// ====== Routes ======
const createHotelRoutes = require("./routes/hotelRoutes");
const createCustomerRoutes = require("./routes/customerRoutes");
const createBookingRoutes = require("./routes/bookingRoutes");
const createReviewRoutes = require("./routes/reviewRoutes");

// ====== Dependency Injection (wiring everything together) ======

// 1. Create repositories
const hotelRepo = new HotelRepository();
const roomRepo = new RoomRepository();
const customerRepo = new CustomerRepository();
const staffRepo = new StaffRepository();
const serviceRepo = new ServiceRepository();
const bookingRepo = new BookingRepository();
const paymentRepo = new PaymentRepository();
const notificationRepo = new NotificationRepository();
const serviceRequestRepo = new ServiceRequestRepository();
const reviewRepo = new ReviewRepository();

// 2. Create services (inject repos)
const hotelService = new HotelService(hotelRepo, roomRepo, staffRepo, serviceRepo);
const customerService = new CustomerService(customerRepo);
const bookingService = new BookingService(bookingRepo, roomRepo, customerRepo);
const paymentService = new PaymentService(paymentRepo);
const notificationService = new NotificationService(notificationRepo);
const serviceRequestService = new ServiceRequestService(serviceRequestRepo, serviceRepo);
const reviewService = new ReviewService(reviewRepo, bookingRepo);

// 3. Create controllers (inject services)
const hotelController = new HotelController(hotelService);
const customerController = new CustomerController(customerService);
const bookingController = new BookingController(
    bookingService, paymentService, notificationService,
    customerService, hotelService, serviceRequestService
);
const reviewController = new ReviewController(reviewService);

// ====== Express App ======
const app = express();
app.use(express.json());

// Mount routes
app.use("/api/hotels", createHotelRoutes(hotelController));
app.use("/api/customers", createCustomerRoutes(customerController));
app.use("/api/bookings", createBookingRoutes(bookingController));
app.use("/api/reviews", createReviewRoutes(reviewController));

// Error handler (must be last)
app.use(errorHandler);

// Start server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Hotel Management API running on http://localhost:${PORT}`);
    console.log(`\nAPI Endpoints:`);
    console.log(`  Hotels:     POST/GET     /api/hotels`);
    console.log(`  Rooms:      POST/GET     /api/hotels/:id/rooms`);
    console.log(`  Staff:      POST/GET     /api/hotels/:id/staff`);
    console.log(`  Services:   POST/GET     /api/hotels/:id/services`);
    console.log(`  Customers:  POST/GET     /api/customers`);
    console.log(`  Bookings:   POST/GET     /api/bookings`);
    console.log(`  Search:     GET          /api/bookings/search?hotelId=1&checkIn=...&checkOut=...`);
    console.log(`  Pay:        POST         /api/bookings/:id/pay`);
    console.log(`  Cancel:     POST         /api/bookings/:id/cancel`);
    console.log(`  Check-in:   POST         /api/bookings/:id/checkin`);
    console.log(`  Check-out:  POST         /api/bookings/:id/checkout`);
    console.log(`  Services:   POST         /api/bookings/:id/services`);
    console.log(`  Reviews:    POST/GET     /api/reviews`);
});

module.exports = app;
