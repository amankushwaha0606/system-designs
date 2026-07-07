# System Designs

Object-oriented design (LLD) practice: a handful of classic interview problems, each implemented as an in-memory system with entities, business rules, and a runnable demo. No databases or frameworks except where noted — the point is class design, not infrastructure.

## Projects

### [`hotel-management`](./hotel-management)
Full hotel booking system: rooms, staff, services, bookings, payments, cancellations, notifications, and reviews.
- Layered into `entities/` (data) and `managers/` (business logic), wired together in `HotelManagementSystem`.
- Notable patterns: Strategy pattern for cancellation refund policies (full/partial/no refund, based on hours until check-in), booking overlap detection, room-capacity validation.
- Run it: `cd hotel-management && node main.js`

### [`hotel-management-backend`](./hotel-management-backend)
The same domain, restructured as a layered Express REST API (`routes` → `controllers` → `services` → `repositories`) with dependency injection wired in `app.js`.
- Run it: `cd hotel-management-backend && npm install && npm start`, then hit `http://localhost:3000/api/*` (see console output for the full endpoint list).

### [`order-management`](./order-management)
Order lifecycle and inventory management: stock deduction on order creation, a state machine for order status (`CREATED → CONFIRMED → SHIPPED → DELIVERED`, or `CANCELED`), and inventory rollback on cancellation.
- Run it: `cd order-management && node main.js`

### [`parking-management`](./parking-management)
Classic "Parking Lot" LLD problem: spots sized SMALL/MEDIUM/LARGE across floors, a vehicle is assigned the smallest spot it still fits in (so larger spots stay free for vehicles that need them), and fee calculation on exit (hourly rate by spot size, minimum 1 hour billed).
- Run it: `cd parking-management && node main.js`

### [`stack-overflow`](./stack-overflow)
Q&A platform core: questions, answers, voting, reputation, and accepted-answer bonuses.
- Questions and answers share a single ID sequence so a vote's `reference_id` can never ambiguously match both a question and an answer.
- Run it: `cd stack-overflow && node main.js`

## Structure

Each subproject is self-contained — its own entities/classes and a `main.js` (or `app.js`) demo that exercises the happy path plus a few edge cases (duplicate votes, invalid state transitions, capacity/overlap checks) via `console.log` output. No shared code between subprojects; each folder can be copied out on its own.

## Why these exist

Practice for the "design an X" class of interview question: modeling entities, choosing where business rules live, and handling the edge cases that come up once you actually try to run the thing (not just sketch the class diagram).
