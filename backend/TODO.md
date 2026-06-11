# Backend (Java) TODO

- [ ] Inspect existing frontend API usage (src/lib/backend.ts) and map to REST endpoints.
- [ ] Add a Java Spring Boot backend project under `backend/`.
- [ ] Implement in-memory models + service logic equivalent to `TicketBookingBackend`.
- [ ] Implement REST controllers for: 
  - [ ] GET /api/events (all)
  - [ ] GET /api/events/search?q=
  - [ ] GET /api/events/category/{category}
  - [ ] GET /api/events/{eventId}
  - [ ] GET /api/events/{eventId}/seats/available
  - [ ] GET /api/events/{eventId}/seats/layout
  - [ ] POST /api/book
  - [ ] GET /api/users/{userId}/tickets
  - [ ] POST /api/tickets/{ticketId}/cancel
- [ ] Add DTOs + validation.
- [ ] Add CORS configuration so React can call backend.
- [ ] Add README with how to run (port, build/run commands).
- [ ] Run `mvn test` and `mvn spring-boot:run` (or `./mvnw`) to verify endpoints.

