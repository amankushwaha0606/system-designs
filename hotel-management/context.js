/*

Designing a Hotel Management System

- Requirements:
    Hotel will have multiple rooms, different size and rates
    Customers can book rooms for a range of dates, can cancel bookings, can check availability, pay fees, get refunds
    Multiple guests in same room,
    Payments methods (credit card, cash, etc)
    Staff management (who did the checking and other services)
    Notifications (email, sms, etc)
    room services (food, laundry, etc)
    can check in check out
    Can review hotels

- Classes:
    - Hotel
        - name
        - location
        - rooms
        - services
        - staff

    - Room
        - room_number
        - type (SINGLE, DOUBLE, SUITE)
        - rate
        - capacity

    - Customer
        - name
        - email
        - phone
        - payment_methods

    - Booking
        - id
        - customer
        - guest_count
        - rooms
        - check_in
        - check_out
        - status (BOOKED, CANCELLED, PENDING, CHECKED_IN, CHECKED_OUT)
        - services_used
        - payment_id

    - Payment
        - id
        - booking
        - amount
        - method (CREDIT_CARD, CASH, etc.)
        - status (PENDING, COMPLETED, FAILED)
        - created_at
        - updated_at

    - Staff
        - id
        - name
        - role (RECEPTIONIST, HOUSEKEEPING, etc.)
        - contact_info

    - Notification
        - id
        - booking
        - message
        - type (BOOKING_CONFIRMATION, CANCELLATION, CHECK_IN_REMINDER, etc.)
        - channel (EMAIL, SMS, etc.)
        - status (SENT, PENDING, FAILED)

    - Service
        - id
        - name
        - description
        - price
        - status (AVAILABLE, UNAVAILABLE, PENDING)
        - type (FOOD, LAUNDRY, etc.)

    - ServiceRequest
        - id
        - booking_id
        - service_id
        - status (REQUESTED, IN_PROGRESS, COMPLETED)
        - requested_at
        - completed_at

    - Review
        - id
        - customer
        - hotel
        - rating (1-5)
        - comment

    - HotelManagementSystem
        - hotels
        - customers
        - bookings
        - payments
        - staff
        - notifications
        - services
        - reviews

        Methods for managing hotels, rooms, customers, bookings, payments, staff, notifications, services, and reviews would go here

        - createHotel(name, location)
        - addRoom
        - editRoom
        - removeRoom
        - addStaff
        - editStaff
        - removeStaff
        - addService
        - createCustomer
        - checkAvailability
        - createBooking
        - makePayment
        - editBooking
        - cancelBooking
        - refundBooking
        - confirmBooking
        - checkIn
        - checkOut
        - sendNotification
        - requestService
        - completeService
        - leaveReview


*/
