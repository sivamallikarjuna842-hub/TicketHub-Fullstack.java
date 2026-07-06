# 🎫 TicketHub Backend — Spring Boot REST API

The **TicketHub Backend** is a production-grade REST API built with **Spring Boot 3.4.4** and **Java 17+**. It powers the TicketHub ticket booking platform with full authentication, role-based access control, booking management, payment processing, real-time WebSocket updates, and an admin analytics dashboard.

---

## 📋 Table of Contents

- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [Configuration](#-configuration)
- [API Endpoints](#-api-endpoints)
- [Database](#-database)
- [Security](#-security)
- [Logging](#-logging)
- [Testing](#-testing)

---

## ⚡ Tech Stack

| Component               | Technology                                    |
|-------------------------|-----------------------------------------------|
| **Runtime**            | Java 17+                                      |
| **Framework**          | Spring Boot 3.4.4                             |
| **ORM**                | Spring Data JPA / Hibernate 6                  |
| **Security**           | Spring Security + JWT (jjwt 0.12.6)           |
| **Database**           | H2 In-Memory (development)                    |
| **Validation**         | Jakarta Bean Validation (Hibernate Validator) |
| **WebSocket**          | Spring WebSocket                              |
| **API Documentation**  | SpringDoc OpenAPI 2.2.0 (Swagger UI)          |
| **Build Tool**         | Maven                                         |
| **Mail**               | Spring Mail (SMTP)                            |
| **Cache**              | Spring Cache Abstraction                      |
| **Monitoring**         | Spring Boot Actuator                          |
| **Password Hashing**   | BCrypt via Spring Security Crypto             |
| **Code Generation**    | Lombok 1.18.38                               |

---

## 📋 Prerequisites

- **Java 17+** (JDK) — [Download](https://adoptium.net/)
- **Maven 3.8+** — [Download](https://maven.apache.org/download.cgi)
- An **IDE** (IntelliJ IDEA, VS Code, or Eclipse with Spring tools)

> **Note:** The backend uses an H2 in-memory database — no external database installation needed.

---

## 🚀 Getting Started

### 1. Build the project

```bash
cd backend
mvn clean compile
```

### 2. Run the server

```bash
mvn spring-boot:run
```

The backend starts at **http://localhost:8081**.

### 3. Verify it's running

```bash
curl http://localhost:8081/actuator/health
```

Expected response:
```json
{"status":"UP"}
```

### 4. Access Swagger UI

Open [http://localhost:8081/swagger-ui.html](http://localhost:8081/swagger-ui.html) for interactive API documentation.

### 5. Access H2 Console

Open [http://localhost:8081/h2-console](http://localhost:8081/h2-console)

- **JDBC URL:** `jdbc:h2:mem:tickethub`
- **Username:** `sa`
- **Password:** *(leave empty)*

---

## 📁 Project Structure

```
backend/
├── pom.xml                              # Maven dependencies & build config
├── README.md
├── TODO.md
├── task_progress.md
│
├── src/
│   └── main/
│       ├── java/com/tickethub/backend/
│       │   ├── BackendApplication.java  # Spring Boot entry point
│       │   │
│       │   ├── config/                  # ✦ Spring Configuration
│       │   │   ├── GlobalExceptionHandler.java  # Centralized error handling
│       │   │   ├── JpaAuditingConfig.java       # JPA audit timestamps
│       │   │   ├── OpenApiConfig.java           # Swagger/OpenAPI setup
│       │   │   ├── WebConfig.java               # CORS configuration
│       │   │   └── WebSocketConfig.java         # Real-time WebSocket setup
│       │   │
│       │   ├── controller/              # ✦ REST Controllers
│       │   │   ├── AuthController.java          # /api/auth/*
│       │   │   ├── UserController.java          # /api/users/*
│       │   │   ├── TicketController.java        # /api/tickets/*
│       │   │   ├── BookingController.java       # /api/bookings/*
│       │   │   ├── PaymentController.java       # /api/payments/*
│       │   │   ├── NotificationController.java  # /api/notifications/*
│       │   │   └── AdminController.java         # /api/admin/*
│       │   │
│       │   ├── dto/                     # ✦ Data Transfer Objects
│       │   │   ├── ApiResponse.java            # Unified response wrapper
│       │   │   ├── AuthResponse.java           # JWT + user response
│       │   │   ├── LoginRequest.java           # Login credentials
│       │   │   ├── RegisterRequest.java        # Registration payload
│       │   │   ├── ForgotPasswordRequest.java  # Email for OTP
│       │   │   ├── ResetPasswordRequest.java   # OTP + new password
│       │   │   ├── ChangePasswordRequest.java  # Current + new password
│       │   │   ├── UpdateProfileRequest.java   # Profile update payload
│       │   │   ├── UserResponse.java           # User data response
│       │   │   ├── TicketRequest.java          # Ticket create/update
│       │   │   ├── BookingRequest.java         # Booking payload
│       │   │   ├── PaymentRequest.java         # Payment processing
│       │   │   ├── SeatLayoutResponse.java     # Seat grid layout
│       │   │   └── AnalyticsResponse.java      # Admin stats
│       │   │
│       │   ├── model/                   # ✦ JPA Entities
│       │   │   ├── User.java                   # Users table
│       │   │   ├── Ticket.java                 # Tickets/events table
│       │   │   ├── Booking.java                # Bookings table
│       │   │   ├── Payment.java                # Payments table
│       │   │   ├── Notification.java            # Notifications table
│       │   │   ├── Role.java                   # Enum: USER, AGENT, ADMIN
│       │   │   ├── TicketCategory.java         # Enum: BUS, TRAIN, FLIGHT, ...
│       │   │   ├── BookingStatus.java           # Enum: CONFIRMED, CANCELLED, ...
│       │   │   ├── PaymentMethod.java          # Enum: CREDIT_CARD, UPI, ...
│       │   │   ├── PaymentStatus.java          # Enum: PENDING, COMPLETED, REFUNDED
│       │   │   └── SeatCategory.java           # Enum: GENERAL, PREMIUM, VIP
│       │   │
│       │   ├── repository/             # ✦ Spring Data Repositories
│       │   │   ├── UserRepository.java
│       │   │   ├── TicketRepository.java
│       │   │   ├── BookingRepository.java
│       │   │   ├── PaymentRepository.java
│       │   │   └── NotificationRepository.java
│       │   │
│       │   ├── security/               # ✦ JWT Authentication & Authorization
│       │   │   ├── SecurityConfig.java         # Spring Security filter chain
│       │   │   ├── JwtService.java             # Token generation & validation
│       │   │   ├── JwtAuthFilter.java          # Once-per-request JWT filter
│       │   │   └── CurrentUser.java            # @CurrentUser annotation
│       │   │
│       │   └── service/                # ✦ Business Logic Layer
│       │       ├── UserService.java            # User CRUD, password, OTP
│       │       ├── TicketService.java          # Ticket CRUD, search, filtering
│       │       ├── BookingService.java         # Booking workflow, seat hold/release
│       │       ├── PaymentService.java         # Payment processing & refunds
│       │       ├── SeatService.java            # Seat layout management
│       │       ├── NotificationService.java    # In-app & email notifications
│       │       └── AnalyticsService.java       # Admin dashboard stats
│       │
│       └── resources/
│           ├── application.properties   # ✦ Environment configuration
│           ├── data.sql                 # ✦ Seed data (users, tickets)
│           ├── logback-spring.xml       # ✦ Logging configuration
│           ├── static/                  # Static resources
│           └── templates/              # Email templates
│
├── logs/                              # Application log files
│   ├── tickethub.log                   # Main application log
│   ├── tickethub.YYYY-MM-DD.log        # Rotated daily logs
│   ├── error.log                       # Error-only log
│   └── error.YYYY-MM-DD.log            # Rotated error logs
│
└── target/                            # Compiled output (generated)
```

---

## ⚙️ Configuration

All configuration is in `src/main/resources/application.properties`:

### Server
```properties
server.port=8081
```

### Database (H2 In-Memory)
```properties
spring.datasource.url=jdbc:h2:mem:tickethub;DB_CLOSE_DELAY=-1
spring.datasource.driverClassName=org.h2.Driver
spring.datasource.username=sa
spring.datasource.password=
spring.h2.console.enabled=true
spring.h2.console.path=/h2-console
spring.jpa.hibernate.ddl-auto=update
spring.sql.init.mode=always
spring.jpa.defer-datasource-initialization=true
```

### JWT
```properties
app.jwt.secret=ChangeThisToALongRandomSecretKeyAtLeast64BytesForHS512Sign-1234567890
app.jwt.expiration-ms=86400000          # 24 hours (access token)
app.jwt.refresh-expiration-ms=604800000  # 7 days (refresh token)
```

### Mail (Stub — no actual SMTP in dev)
```properties
spring.mail.host=localhost
spring.mail.port=2525
spring.mail.properties.mail.smtp.auth=false
```

### Logging
```properties
logging.level.org.springframework.security=INFO
logging.level.com.tickethub=INFO
```

---

## 🔌 API Endpoints

### Auth (`/api/auth`)
| Method | Path               | Description                    | Auth     |
|--------|--------------------|--------------------------------|----------|
| POST   | `/register`        | Register a new user account    | Public   |
| POST   | `/login`           | Authenticate and get JWT       | Public   |
| POST   | `/forgot-password` | Request OTP for password reset | Public   |
| POST   | `/reset-password`  | Reset password using OTP       | Public   |
| POST   | `/validate-otp`    | Validate OTP code              | Public   |
| POST   | `/refresh`         | Refresh access token           | Public   |

### Users (`/api/users`)
| Method | Path                  | Description              | Auth       |
|--------|-----------------------|--------------------------|------------|
| GET    | `/me`                 | Get current user profile | Any Auth   |
| PUT    | `/me`                 | Update user profile      | Any Auth   |
| POST   | `/me/change-password` | Change user password     | Any Auth   |
| DELETE | `/me`                 | Delete user account      | Any Auth   |
| GET    | `/`                   | List all users           | Admin      |
| GET    | `/{id}`               | Get user by ID           | Admin      |

### Tickets (`/api/tickets`)
| Method | Path                        | Description                   | Auth       |
|--------|-----------------------------|-------------------------------|------------|
| GET    | `/`                         | List all tickets/events       | Public     |
| GET    | `/search`                   | Search tickets (q, category,  | Public     |
|        |                             | minPrice, maxPrice, date)     |            |
| GET    | `/{id}`                     | Get ticket by ID              | Public     |
| GET    | `/{id}/seats/layout`        | Get seat layout visualization | Public     |
| GET    | `/category/{category}`      | Get tickets by category       | Public     |
| POST   | `/`                         | Create a new ticket           | Admin      |
| PUT    | `/{id}`                     | Update a ticket               | Admin      |
| DELETE | `/{id}`                     | Delete a ticket               | Admin      |

### Bookings (`/api/bookings`)
| Method | Path                 | Description                   | Auth       |
|--------|----------------------|-------------------------------|------------|
| POST   | `/`                  | Create a new booking          | User       |
| GET    | `/`                  | Get current user's bookings   | User       |
| GET    | `/{id}`              | Get booking by ID             | User       |
| POST   | `/{id}/cancel`       | Cancel a booking              | User       |
| POST   | `/hold-seats`        | Temporarily hold seats        | User       |
| POST   | `/release-seats`     | Release held seats            | User       |
| GET    | `/admin/all`         | List all bookings             | Admin      |

### Payments (`/api/payments`)
| Method | Path            | Description                   | Auth       |
|--------|-----------------|-------------------------------|------------|
| POST   | `/process`      | Process a payment             | User       |
| GET    | `/`             | Get current user's payments   | User       |
| POST   | `/{id}/refund`  | Refund a payment              | Admin      |
| GET    | `/admin/all`    | List all payments             | Admin      |

### Admin (`/api/admin`)
| Method | Path                          | Description                        | Auth  |
|--------|-------------------------------|------------------------------------|-------|
| GET    | `/dashboard`                  | Admin dashboard aggregate stats    | Admin |
| GET    | `/stats/bookings`             | Booking statistics over time       | Admin |
| GET    | `/stats/tickets-by-category`  | Ticket count grouped by category   | Admin |
| GET    | `/stats/revenue`              | Revenue statistics                 | Admin |

### Notifications (`/api/notifications`)
| Method | Path                  | Description                   | Auth     |
|--------|-----------------------|-------------------------------|----------|
| GET    | `/`                   | Get user's notifications      | Any Auth |
| GET    | `/unread-count`       | Get unread notification count | Any Auth |
| PUT    | `/{id}/read`          | Mark notification as read     | Any Auth |
| PUT    | `/mark-all-read`      | Mark all notifications read   | Any Auth |

---

## 🗄️ Database

### Schema

The application uses an **H2 in-memory database** with `ddl-auto=update`, so tables are automatically created from JPA entities.

### Seed Data

On startup, `data.sql` populates the database with:

**Users (3):**
| Name            | Email                   | Role    |
|-----------------|-------------------------|---------|
| Admin User      | admin@tickethub.com     | ADMIN   |
| Agent User      | agent@tickethub.com     | AGENT   |
| Regular User    | user@tickethub.com      | USER    |

> All passwords are BCrypt hashes of `password123`.

**Tickets (12):** Including Bus, Train, Flight, Movie, Event, Concert, Sports, and Theater categories with realistic data for Indian venues.

### Entity Relationships

```
User ──1:N──→ Booking ──N:1──→ Ticket
 │              │
 │              └──1:1──→ Payment
 │
 └──1:N──→ Notification
```

---

## 🔐 Security

### Authentication Flow

1. **Login:** User sends email + password → backend validates → returns JWT access token + refresh token
2. **Request:** Frontend attaches `Authorization: Bearer <token>` header
3. **Verification:** `JwtAuthFilter` extracts token, validates signature & expiry, loads user from DB
4. **Authorization:** Role-based checks via `SecurityConfig` matchers and `@PreAuthorize` annotations

### Token Details

| Token         | TTL    | Purpose                            |
|---------------|--------|------------------------------------|
| Access Token  | 24h    | Authenticates API requests         |
| Refresh Token | 7d     | Obtains new access tokens silently |

### Password Security

- BCrypt hashing with strength factor 10
- Passwords are never returned in API responses
- Change password requires current password verification
- Reset password uses time-limited OTP

### CORS

Configured to allow:
- `http://localhost:5173` (Vite dev server)
- `http://127.0.0.1:5173`
- All standard HTTP methods

### Role Hierarchy

```
ADMIN → full access to all endpoints
AGENT → elevated access for ticket management
USER  → standard user access (own bookings, profile, etc.)
```

---

## 📝 Logging

The application uses **Logback** with the following configuration (`logback-spring.xml`):

| Log File                        | Content                     | Retention |
|---------------------------------|-----------------------------|-----------|
| `logs/tickethub.log`            | All application logs        | 30 days   |
| `logs/tickethub.YYYY-MM-DD.log` | Daily rotated archive       | 30 days   |
| `logs/error.log`                | ERROR level only            | 30 days   |
| `logs/error.YYYY-MM-DD.log`     | Daily rotated error archive | 30 days   |

Log pattern: `%d{yyyy-MM-dd HH:mm:ss.SSS} [%thread] %-5level %logger{36} - %msg%n`

---

## 🧪 Testing

```bash
# Run all tests
mvn test

# Run a specific test class
mvn test -Dtest=UserServiceTest

# Run with verbose output
mvn test -X
```

---

## 📚 Useful Maven Commands

```bash
# Clean build
mvn clean install

# Run without tests
mvn spring-boot:run -DskipTests

# Package as JAR
mvn clean package

# Run the JAR
java -jar target/backend-1.0.0.jar

# Check dependency tree
mvn dependency:tree
```

---

## 🐛 Common Issues & Troubleshooting

| Issue                          | Solution                                           |
|--------------------------------|----------------------------------------------------|
| Port 8081 already in use       | Kill the process or change `server.port`           |
| Seed data not loading          | Ensure `spring.sql.init.mode=always` is set        |
| Login returns 500 error        | Check logs — likely missing Jackson JSR310 module  |
| CORS errors in browser         | Verify WebConfig allows `localhost:5173`           |
| Token expired                  | Use the refresh token endpoint to get a new token  |
| H2 console access denied       | Ensure `/h2-console/**` is permitted in SecurityConfig |

---

## 📜 License

This is a **demonstration project** for full-stack development with Spring Boot.
Built as a portfolio project showcasing enterprise Java development practices.

---

<p align="center">
  Made with ❤️ for better ticket booking experiences
</p>#   t i c k e t h u b . b a c k e n d  
 