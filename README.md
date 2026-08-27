# EventHub — Event Management System

A full-stack event management application built with **React**, **Spring Boot**, and **MySQL**, developed as an internship assessment project.

Users can register, create and manage events, mark them as public or private, browse public events created by others, and RSVP to them.

Repository: [github.com/abinash1417/Event-Management-System](https://github.com/abinash1417/Event-Management-System)

---

## Tech Stack

**Backend**
- Java 21 (or 17+)
- Spring Boot 4.x
- Spring Security + JWT (stateless authentication)
- Spring Data JPA / Hibernate
- MySQL
- Lombok
- Maven

**Frontend**
- React (Vite)
- React Router
- Axios
- Tailwind CSS v4

---

## Features

### Core Requirements
- ✅ User registration and login (JWT-based authentication)
- ✅ Create events with title, description, date, time, and location
- ✅ View a list of your own events, with a details page for each
- ✅ Edit and delete your own events
- ✅ Data persisted in MySQL via Spring Data JPA

### Bonus Features Implemented
- ✅ **Public and Private events** — event owners choose visibility; private events are hidden from everyone except the owner at the API level (not just the UI)
- ✅ **RSVP system** — users can mark themselves Going / Maybe / Not Going on public events; only the event owner can view the full RSVP list
- ✅ **Search and filters** — the Explore page supports filtering public events by title/location text and by exact date
- ✅ **Event invitations (link-sharing)** — a "Copy Invite Link" button on public event details pages generates a shareable direct link
- ✅ **In-app reminders** — the dashboard shows a reminder banner for any of your own events happening today
- ✅ **Double-booking prevention** — the backend rejects creating or editing an event if another event already exists at the same location, date, and time
- ✅ **Show/hide password toggle** on login and registration forms

### Known Limitations (Scoped Out)
These were consciously left out due to the added infrastructure they require, which was out of scope for a basic-level assessment:
- **Email notifications / email invitations** — would require SMTP integration (e.g. JavaMailSender + a mail provider). Only the in-app and link-sharing equivalents were built.
- **Calendar view (FullCalendar)** — events are currently listed in cards rather than a calendar grid.
- **In-app reminders** only check "is this event today," and only for events you own (not events you've RSVP'd to).

---

## Project Structure

```
event-management-project/
├── backend/                  # Spring Boot API
│   └── src/main/java/com/eventmanager/event_management_system/
│       ├── config/           # Security configuration
│       ├── controller/       # REST controllers
│       ├── dto/               # Request/response DTOs
│       ├── entity/            # JPA entities
│       ├── exception/         # Custom exceptions + global handler
│       ├── repository/        # Spring Data JPA repositories
│       ├── security/          # JWT utilities, filters
│       └── service/            # Service interfaces + implementations
├── frontend/                  # React (Vite) client
│   └── src/
│       ├── api/                # Axios instance with JWT interceptor
│       ├── components/         # Reusable UI components
│       ├── context/            # Auth context (global login state)
│       ├── pages/               # Route-level pages
│       └── services/            # API call functions per resource
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites
- Java 17 or newer (project developed with Java 21/23)
- Node.js 18+
- MySQL 8.x
- Maven (or use the included `mvnw` wrapper)

### 1. Clone the repository

```bash
git clone https://github.com/abinash1417/Event-Management-System.git
cd Event-Management-System
```

### 2. Database Setup

Create the database in MySQL:

```sql
CREATE DATABASE event_management_db;
```

### 3. Backend Setup

```bash
cd backend
```

This repo does **not** include `application.properties` directly (it's gitignored, since it holds a real database password). Instead, copy the provided template and fill in your own values:

```bash
cd src/main/resources
copy application.properties.example application.properties
```
*(On macOS/Linux, use `cp application.properties.example application.properties` instead.)*

Open the new `application.properties` and set your local MySQL password:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/event_management_db
spring.datasource.username=root
spring.datasource.password=your_mysql_password_here
```

Run the application (from the `backend` folder):

```bash
./mvnw spring-boot:run
```

The backend starts on **http://localhost:8080**. Tables are created automatically on first run (`spring.jpa.hibernate.ddl-auto=update`).

### 4. Frontend Setup

In a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend starts on **http://localhost:5173**.

### 5. Using the App

1. Open `http://localhost:5173`
2. Register a new account
3. Create an event (choose Public or Private)
4. Explore public events created by other accounts (register a second test account to try RSVP and permission checks)

---

## API Overview

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new user | No |
| POST | `/api/auth/login` | Log in, returns JWT | No |
| POST | `/api/events` | Create an event | Yes |
| GET | `/api/events/my` | Get your own events | Yes |
| GET | `/api/events/public` | Get all public events | No |
| GET | `/api/events/{id}` | Get event details | Yes* |
| PUT | `/api/events/{id}` | Update an event (owner only) | Yes |
| DELETE | `/api/events/{id}` | Delete an event (owner only) | Yes |
| POST | `/api/events/{id}/rsvp` | Submit/update your RSVP | Yes |
| GET | `/api/events/{id}/rsvp` | View RSVP list (owner only) | Yes |

\* Private events additionally require the requester to be the owner.

---

## Design Notes

- **JWT stateless authentication** — no server-side sessions; the token is validated on every request via a custom filter.
- **DTOs everywhere** — entities are never returned directly from controllers, separating what's stored from what's exposed over the API.
- **Service interfaces + implementations** — e.g. `EventService` / `EventServiceImpl` — a light application of Dependency Inversion, common practice in Spring applications.
- **Ownership checks in the service layer** — every update/delete verifies the requester owns the resource, preventing users from modifying others' events by guessing IDs.
- **`@Transactional` on service methods** — required because lazy-loaded relationships (like an event's owner) are read after the initial query; without an open transaction boundary, this throws a `LazyInitializationException`.
- **Credentials kept out of version control** — `application.properties` is gitignored; a `.example` template is committed instead so anyone cloning the repo can set up their own local database credentials without exposing real ones.

---

## Author

Built by Kopalachandran Abinash as part of an internship technical assessment.
