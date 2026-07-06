# 🎫 TicketHub — Full-Stack Ticket Booking Management System

A production-ready **full-stack ticket booking system** built with **Spring Boot** (Java 17+) and **React 19** with **Redux Toolkit**. Features multi-role authentication (User, Admin, Agent), real-time seat selection, booking management, payment processing, and an interactive admin dashboard with analytics.

---

## 📋 Table of Contents

- [Tech Stack](#-tech-stack)
- [Architecture Overview](#-architecture-overview)
- [Features](#-features)
- [Getting Started](#-getting-started)
- [API Endpoints](#-api-endpoints)
- [Sample Credentials](#-sample-credentials)
- [Frontend Pages & Routes](#-frontend-pages--routes)
- [Project Structure](#-project-structure)
- [Security](#-security)
- [License](#-license)

---

## ⚡ Tech Stack

### **Backend**
| Component             | Technology                         |
|-----------------------|------------------------------------|
| **Runtime**          | Java 17+                           |
| **Framework**        | Spring Boot 3.4.4                  |
| **ORM**              | Spring Data JPA / Hibernate        |
| **Security**         | Spring Security + JWT (jjwt 0.12.6)|
| **Database**         | H2 In-Memory (dev)                 |
| **Validation**       | Jakarta Bean Validation            |
| **WebSocket**        | Spring WebSocket (real-time seats) |
| **API Docs**         | SpringDoc OpenAPI (Swagger UI)     |
| **Build Tool**       | Maven                              |
| **Mail**             | Spring Mail (SMTP)                 |

### **Frontend**
| Component             | Technology                         |
|-----------------------|------------------------------------|
| **UI Library**       | React 19.2.6                       |
| **State Management** | Redux Toolkit 2.12                 |
| **Routing**          | React Router DOM 7.17              |
| **UI Components**    | MUI (Material-UI) 9.1              |
| **HTTP Client**      | Axios 1.17                         |
| **Notifications**    | react-hot-toast                    |
| **Styling**          | Tailwind CSS 4.1 + MUI sx          |
| **Build Tool**       | Vite 7.3.2                         |
| **Language**         | TypeScript 5.9                     |

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    Browser (Vite Dev)                    │
│                    localhost:5173                        │
├─────────────────────────────────────────────────────────┤
│  React App (SPA)                                        │
│  ┌─────────┐ ┌──────────┐ ┌──────────┐ ┌────────────┐  │
│  │ Pages   │ │Components│ │  Store   │ │  Utils/API │  │
│  │ (Login, │ │ (Navbar, │ │ (Redux   │ │ (Axios     │  │
│  │Dashboard│ │ Loader,  │ │  Slices) │ │  Client)   │  │
│  │ ...)    │ │ ...)     │ │          │ │            │  │
│  └─────────┘ └──────────┘ └──────────┘ └────────────┘  │
└──────────────────────┬──────────────────────────────────┘
                       │ REST API (via Vite proxy /api → :8081)
                       ▼
┌─────────────────────────────────────────────────────────┐
│               Spring Boot Backend                       │
│               localhost:8081                            │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌────────────┐  │
│  │Controllers│ │ Services │ │ Security │ │  JPA Repos  │  │
│  │ (REST)   │ │ (Business│ │ (JWT Auth│ │ (Hibernate) │  │
│  │          │ │  Logic)  │ │  Filter) │ │            │  │
│  └──────────┘ └──────────┘ └──────────┘ └──────┬─────┘  │
│                                                  │       │
│                                          ┌───────▼──────┐ │
│                                          │  H2 Database  │ │
│                                          │  (In-Memory)  │ │
│                                          └──────────────┘ │
└─────────────────────────────────────────────────────────┘
```

---

## ✨ Features

### 🔐 **Authentication & Authorization**
- JWT-based login/register with access + refresh token rotation
- Multi-role support: `USER`, `AGENT`, `ADMIN`
- Protected routes with role-based access control
- Auto token refresh on 401 responses
- Forgot/reset password with OTP

### 🎟️ **Ticket Management**
- Browse tickets by category: Bus, Train, Flight, Movie, Event, Concert, Sports, Theater
- Search by keyword, filter by category/date/price range
- Interactive seat layout visualization with real-time availability
- Multi-seat booking with hold/release mechanism

### 💳 **Booking & Payments**
- Complete booking lifecycle: hold → confirm → payment → ticket issued
- Multiple payment methods: Credit Card, UPI, Net Banking, Wallet
- Booking cancellation with refund processing
- Booking history for users and admin

### 👤 **User Profile**
- View/edit profile with profile image upload
- Change password
- Bookmarked tickets
- Notification inbox with read/unread status

### 🛠️ **Admin Dashboard**
- Real-time analytics: revenue, booking stats, tickets by category
- Manage all users, tickets, bookings, payments
- Revenue breakdown with charts

### 📡 **Real-Time Updates**
- WebSocket-based seat availability updates
- Instant notifications

---

## 🚀 Getting Started

### Prerequisites

- **Java 17+** (JDK)
- **Node.js 18+** and **npm**
- **Maven** (or use system `mvn`)

### 1️⃣ Clone & Install

```bash
# Clone the repository
git clone <repo-url>
cd full-stack-java

# Install frontend dependencies
npm install
```

### 2️⃣ Start the Backend

```bash
cd backend
mvn clean spring-boot:run
```

The backend starts at **http://localhost:8081**.

> The H2 database is initialized with seed data (users, tickets on port 8081).

### 3️⃣ Start the Frontend

```bash
# From project root
npm run dev
```

The frontend starts at **http://localhost:5173**.

The Vite dev server proxies `/api/*` requests to `http://localhost:8081` automatically.

---

## 🔌 API Endpoints

### **Auth** (`/api/auth`)
| Method | Path               | Description              | Auth     |
|--------|---------------------|--------------------------|----------|
| POST   | `/register`         | Register new user        | Public   |
| POST   | `/login`            | Login                    | Public   |
| POST   | `/forgot-password`  | Request password reset   | Public   |
| POST   | `/reset-password`   | Reset password with OTP  | Public   |
| POST   | `/refresh`          | Refresh access token     | Public   |

### **Users** (`/api/users`)
| Method | Path            | Description           | Auth     |
|--------|-----------------|-----------------------|----------|
| GET    | `/me`           | Get current user      | Any Auth |
| PUT    | `/me`           | Update profile        | Any Auth |
| POST   | `/me/change-password` | Change password   | Any Auth |
| DELETE | `/me`           | Delete account        | Any Auth |
| GET    | `/`             | List all users        | Admin    |

### **Tickets** (`/api/tickets`)
| Method | Path                        | Description            | Auth     |
|--------|------------------------------|------------------------|----------|
| GET    | `/`                          | List all tickets       | Public   |
| GET    | `/search?q=&category=&...`  | Search tickets         | Public   |
| GET    | `/{id}`                      | Get ticket by ID       | Public   |
| GET    | `/{id}/seats/layout`         | Get seat layout        | Public   |
| POST   | `/`                          | Create ticket          | Admin    |
| PUT    | `/{id}`                      | Update ticket          | Admin    |
| DELETE | `/{id}`                      | Delete ticket          | Admin    |

### **Bookings** (`/api/bookings`)
| Method | Path                 | Description              | Auth     |
|--------|-----------------------|--------------------------|----------|
| POST   | `/`                   | Create booking           | User     |
| GET    | `/`                   | Get user's bookings      | User     |
| GET    | `/{id}`               | Get booking details      | User     |
| POST   | `/{id}/cancel`        | Cancel booking           | User     |
| POST   | `/hold-seats`         | Hold seats temporarily   | User     |
| POST   | `/release-seats`      | Release held seats       | User     |
| GET    | `/admin/all`          | List all bookings        | Admin    |

### **Payments** (`/api/payments`)
| Method | Path            | Description          | Auth     |
|--------|-----------------|----------------------|----------|
| POST   | `/process`      | Process payment      | User     |
| GET    | `/`             | User's payments      | User     |
| POST   | `/{id}/refund`  | Refund payment       | Admin    |
| GET    | `/admin/all`    | All payments         | Admin    |

### **Admin** (`/api/admin`)
| Method | Path                      | Description                | Auth  |
|--------|---------------------------|----------------------------|-------|
| GET    | `/dashboard`              | Admin dashboard stats      | Admin |
| GET    | `/stats/bookings`         | Booking statistics         | Admin |
| GET    | `/stats/tickets-by-category` | Tickets grouped by category | Admin |
| GET    | `/stats/revenue`          | Revenue statistics         | Admin |

### **Notifications** (`/api/notifications`)
| Method | Path                  | Description             | Auth     |
|--------|------------------------|-------------------------|----------|
| GET    | `/`                    | User's notifications    | Any Auth |
| GET    | `/unread-count`        | Unread count            | Any Auth |
| PUT    | `/{id}/read`           | Mark as read            | Any Auth |
| PUT    | `/mark-all-read`       | Mark all as read        | Any Auth |

---

## 👤 Sample Credentials

| Role  | Email                     | Password      |
|-------|---------------------------|---------------|
| Admin | `admin@tickethub.com`     | `password123` |
| Agent | `agent@tickethub.com`     | `password123` |
| User  | `user@tickethub.com`      | `password123` |

---

## 🖥️ Frontend Pages & Routes

| Path                     | Page                  | Access     |
|--------------------------|-----------------------|------------|
| `/` or `/dashboard`      | Dashboard             | Auth       |
| `/login`                 | Login                 | Public     |
| `/register`              | Register              | Public     |
| `/tickets`               | Search Tickets        | Auth       |
| `/tickets/:id/seats`     | Seat Selection        | Auth       |
| `/booking/confirmation`  | Booking Confirmation  | Auth       |
| `/payment`               | Payment               | Auth       |
| `/profile`               | Profile               | Auth       |
| `/booking-history`       | Booking History       | Auth       |
| `/notifications`         | Notifications         | Auth       |
| `/admin`                 | Admin Dashboard       | Admin      |

---

## 📁 Project Structure

```
├── README.md
├── package.json                  # Frontend dependencies
├── vite.config.ts                # Vite config with API proxy
├── tsconfig.json
├── index.html
│
├── src/                          # ★ Frontend (React)
│   ├── main.tsx                  # Entry point
│   ├── App.jsx                   # Root component & routing
│   ├── index.css                 # Tailwind CSS imports
│   │
│   ├── components/               # Shared UI components
│   │   ├── Navbar.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── Loading.jsx
│   │   ├── PageTransition.jsx
│   │   └── ...
│   │
│   ├── pages/                    # Route pages
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── SearchTickets.jsx
│   │   ├── SeatSelection.jsx
│   │   ├── BookingConfirmation.jsx
│   │   ├── Payment.jsx
│   │   ├── Profile.jsx
│   │   ├── BookingHistory.jsx
│   │   ├── Notifications.jsx
│   │   ├── AdminDashboard.jsx
│   │   └── ...
│   │
│   ├── store/                    # Redux state management
│   │   ├── index.js              # Store configuration
│   │   ├── authSlice.js          # Auth state
│   │   ├── ticketSlice.js        # Ticket state
│   │   ├── bookingSlice.js       # Booking state
│   │   ├── adminSlice.js         # Admin state
│   │   └── notificationSlice.js  # Notification state
│   │
│   └── utils/
│       └── api.js                # Axios client + API services
│
├── backend/                      # ★ Backend (Spring Boot)
│   ├── pom.xml                   # Maven dependencies
│   ├── README.md
│   │
│   └── src/main/
│       ├── java/com/tickethub/backend/
│       │   ├── BackendApplication.java
│       │   │
│       │   ├── config/           # Spring configuration
│       │   │   ├── GlobalExceptionHandler.java
│       │   │   ├── JpaAuditingConfig.java
│       │   │   ├── OpenApiConfig.java
│       │   │   ├── WebConfig.java          (CORS)
│       │   │   └── WebSocketConfig.java
│       │   │
│       │   ├── controller/       # REST Controllers
│       │   │   ├── AuthController.java
│       │   │   ├── UserController.java
│       │   │   ├── TicketController.java
│       │   │   ├── BookingController.java
│       │   │   ├── PaymentController.java
│       │   │   ├── NotificationController.java
│       │   │   └── AdminController.java
│       │   │
│       │   ├── dto/              # Data Transfer Objects
│       │   │   ├── ApiResponse.java
│       │   │   ├── AuthResponse.java
│       │   │   ├── LoginRequest.java
│       │   │   ├── RegisterRequest.java
│       │   │   ├── BookingRequest.java
│       │   │   ├── PaymentRequest.java
│       │   │   └── ...
│       │   │
│       │   ├── model/            # JPA Entities
│       │   │   ├── User.java
│       │   │   ├── Ticket.java
│       │   │   ├── Booking.java
│       │   │   ├── Payment.java
│       │   │   ├── Notification.java
│       │   │   ├── Role.java (enum)
│       │   │   └── ...
│       │   │
│       │   ├── repository/       # Spring Data Repositories
│       │   │   ├── UserRepository.java
│       │   │   ├── TicketRepository.java
│       │   │   ├── BookingRepository.java
│       │   │   ├── PaymentRepository.java
│       │   │   └── NotificationRepository.java
│       │   │
│       │   ├── security/         # JWT + Spring Security
│       │   │   ├── SecurityConfig.java
│       │   │   ├── JwtService.java
│       │   │   ├── JwtAuthFilter.java
│       │   │   └── CurrentUser.java
│       │   │
│       │   └── service/          # Business logic
│       │       ├── UserService.java
│       │       ├── TicketService.java
│       │       ├── BookingService.java
│       │       ├── PaymentService.java
│       │       ├── NotificationService.java
│       │       ├── SeatService.java
│       │       └── AnalyticsService.java
│       │
│       └── resources/
│           ├── application.properties   # DB, JWT, Mail config
│           ├── data.sql                 # Seed data
│           └── logback-spring.xml       # Logging config
│
└── backend/logs/                # Application logs
```

---

## 🔐 Security

- **JWT Authentication**: Access token (24h) + Refresh token (7d) with rotation
- **Password Hashing**: BCrypt (strength 10)
- **Role-Based Access Control**: `@PreAuthorize` annotations
- **Stateless Sessions**: `SessionCreationPolicy.STATELESS`
- **CORS**: Whitelisted origins for dev servers
- **Input Validation**: Jakarta Bean Validation on all DTOs
- **Global Exception Handler**: Consistent error response format

---

## ⚙️ Configuration Highlights

### Environment Variables (application.properties)
| Property                     | Description                | Default                |
|------------------------------|----------------------------|------------------------|
| `server.port`                | Backend port               | `8081`                 |
| `app.jwt.secret`             | JWT signing key            | *(64+ chars)*          |
| `app.jwt.expiration-ms`      | Access token TTL           | `86400000` (24h)       |
| `app.jwt.refresh-expiration-ms` | Refresh token TTL       | `604800000` (7d)       |
| `spring.sql.init.mode`       | Seed data initialization   | `always`               |

### Vite Proxy (vite.config.ts)
```ts
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:8081',
      changeOrigin: true,
    }
  }
}
```

---

## 🧪 Running Tests

```bash
# Backend tests
cd backend
mvn test

# Frontend (coming soon)
# npm test
```

---

## 📜 License

This is a **demonstration project** for full-stack development with Spring Boot + React.  
Built as a portfolio project showcasing modern enterprise Java + React development practices.

---

<p align="center">
  Made with ❤️ for better ticket booking experiences
</p>#   T i c k e t h u b F u l l s t a c k  
 #   T i c k e t h u b F u l l s t a c k  
 