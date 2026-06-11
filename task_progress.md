# Ticket Booking Management System — Build Progress

## Backend (Spring Boot 3 + Java 17)
- [x] Update `pom.xml` with all required dependencies
- [x] Create JPA entities: User, Ticket, Booking, Payment, Notification + enums
- [x] Create JPA repositories
- [ ] Enable JPA Auditing
- [ ] Create JWT service + Spring Security config + role-based access
- [ ] Create DTOs (request/response)
- [ ] Create services: UserService, TicketService, BookingService, PaymentService, NotificationService, AnalyticsService
- [ ] Create AuthController (register, login, forgot, reset, otp)
- [ ] Create UserController (CRUD + me)
- [ ] Create TicketController (CRUD, search, seat-availability)
- [ ] Create BookingController (book, cancel, history)
- [ ] Create PaymentController (process, refund, history)
- [ ] Create AdminController (analytics, reports)
- [ ] Create NotificationController (list/mark read)
- [ ] WebSocket config for live seat-availability updates
- [ ] Seed sample data on startup (CommandLineRunner)
- [ ] CORS config for frontend ports
- [ ] Build and start backend

## Frontend (React 19 + Vite + Tailwind)
- [ ] Add dependencies: react-router-dom, axios, redux-toolkit, react-redux, react-hook-form, jwt-decode, lucide-react
- [ ] Create `src/api` (axios instance with JWT interceptor)
- [ ] Create `src/store` (Redux Toolkit slices)
- [ ] Create `src/components/auth` (Login, Register, ForgotPassword, ResetPassword)
- [ ] Create `src/components/dashboard`
- [ ] Create `src/components/search` (TicketSearch with filters)
- [ ] Create `src/components/seat` (SeatMap with VIP/Premium/Standard)
- [ ] Create `src/components/booking` (Passenger details, fare calc, promo code, GST)
- [ ] Create `src/components/payment` (UPI, Card, NetBanking, success, failure, invoice)
- [ ] Create `src/components/profile`
- [ ] Create `src/components/history`
- [ ] Create `src/components/admin` (Manage users, bookings, tickets, analytics, reports)
- [ ] Create `src/components/notifications`
- [ ] Create `src/components/common` (Navbar, ProtectedRoute, AdminRoute, Loader, Toast)
- [ ] Update `App.tsx` to use React Router
- [ ] Build & verify dev server connects to backend
