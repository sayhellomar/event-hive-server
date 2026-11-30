# EventHive – Event Management & Booking API

EventHive is a backend API for an event management and ticket booking platform built with Node.js, Express.js, TypeScript, and PostgreSQL. It provides a structured system for managing events, handling user authentication, and simplifying the ticket booking process.

The platform supports two types of users: organizers and attendees. Organizers can create, update, and manage events, while attendees can explore available events, book tickets, and manage or cancel their bookings.

EventHive uses JWT-based authentication and role-based authorization to protect private routes and ensure users can only access permitted features. It also includes booking validation, available seat management, and PostgreSQL transactions to maintain data consistency and prevent multiple users from booking more seats than an event has available.

The project follows a modular architecture with separate routes, controllers, services, and repositories to keep the code organized, maintainable, and easy to extend.

## Features

-   User registration and login.
-   JWT-based authentication and role-based authorization.
-   Two user roles: `organizer` and `attendee`.
-   Event creation, retrieval, updating, and deletion.
-   Event browsing and details.
-   Ticket booking and booking management.
-   Booking cancellation.
-   Available seat management.
-   Input validation and centralized error handling.
-   PostgreSQL NeonDB database integration.

## Technologies Used

-   Node.js
-   Express.js
-   TypeScript
-   PostgreSQL
-   JWT (JSON Web Token)
-   Vercel (Deployment)

## Project Setup

### Prerequisites

Make sure you have the following installed:

-   Node.js
-   npm
-   PostgreSQL database

### 1. Clone the repository

```bash
git clone https://github.com/sayhellomar/event-hive-server.git
```

### 2. Navigate to the project directory

```bash
cd event-hive-server
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

Use the following `.env` as a reference:

```env
PORT=5000
DATABASE_URL_POOLED=your_postgresql_pooled_connection_string
JWT_SECRET_KEY=your_secret_key
```

Replace the placeholder values with your actual configuration.

**Important:** Never commit your `.env` file or expose your database credentials and JWT secret.

### 5. Run the development server

```bash
npm run dev
```

The API will be available at:

```text
http://localhost:5000
```

## Environment Variables

| Variable              | Description                                   |
| --------------------- | --------------------------------------------- |
| `PORT`                | Port number for the Express server            |
| `DATABASE_URL_POOLED` | PostgreSQL pooled database connection URL     |
| `JWT_SECRET_KEY`      | Secret key used to sign and verify JWT tokens |

## API Documentation

**Base URL:**

```text
https://event-hive-server-cyan.vercel.app/api/v1
```

### Authentication APIs

Base path: `/auth`

| Method | Endpoint       | Description             | Access |
| ------ | -------------- | ----------------------- | ------ |
| POST   | `/auth/signup` | Register a new user     | Public |
| POST   | `/auth/login`  | Log in an existing user | Public |

#### POST `/auth/signup`

Register a new user.

#### POST `/auth/login`

Authenticate a user and receive an authentication token.

### Event APIs

Base path: `/events`

| Method | Endpoint      | Description               | Access    |
| ------ | ------------- | ------------------------- | --------- |
| POST   | `/events`     | Create a new event        | Organizer |
| GET    | `/events`     | Retrieve all events       | Public    |
| GET    | `/events/:id` | Retrieve a specific event | Public    |
| PATCH  | `/events/:id` | Update an event           | Organizer |
| DELETE | `/events/:id` | Delete an event           | Organizer |

#### POST `/events`

Creates a new event. Only authenticated organizers can create events.

#### GET `/events`

Retrieves the list of available events.

#### GET `/events/:id`

Retrieves event details using the event ID.

#### PATCH `/events/:id`

Updates an existing event. Only authenticated organizers can perform this operation.

#### DELETE `/events/:id`

Deletes an event. Only authenticated organizers can perform this operation.

### Booking APIs

Base path: `/bookings`

| Method | Endpoint               | Description                | Access              |
| ------ | ---------------------- | -------------------------- | ------------------- |
| POST   | `/bookings`            | Book tickets for an event  | Attendee, Organizer |
| GET    | `/bookings`            | Retrieve bookings for user | Attendee, Organizer |
| PATCH  | `/bookings/:id/cancel` | Cancel a booking           | Attendee, Organizer |

#### POST `/bookings`

Books tickets for a selected event. Both attendees and organizers can book tickets.

#### GET `/bookings`

Retrieves bookings for the authenticated user.

#### PATCH `/bookings/:id/cancel`

Cancels an existing booking and handles the associated seat availability.

## Authentication & Authorization

EventHive uses JWT-based authentication and role-based authorization.

Supported roles:

-   `organizer` – Can create, update, and delete own events but not allowed to book own event. Allowed to join/book other organizer events
-   `attendee` – Can browse events and book tickets and cancel own booking

Protected endpoints require an authentication token in the request's `Authorization` header.

```http
Authorization: YOUR_JWT_TOKEN
```

## API Route Summary

| Module         | Endpoint count |
| -------------- | -------------: |
| Authentication |              2 |
| Events         |              5 |
| Bookings       |              3 |
| **Total**      |         **10** |

## Interview Video

Technical explanation will be available here:

[JWT Authentication Flow](https://drive.google.com/file/d/1tvcLPzBCBJ4FuNEj6lE78AuzTonHCY0C/view?usp=drive_link)

[Role-Based Authorization](https://drive.google.com/file/d/1Br4aMsXLGIqF8Vt9LL4o8VgZlqES4ycg/view?usp=drive_link)

## Deployment

The backend API is deployed on Vercel.

**Production URL:** https://event-hive-server-cyan.vercel.app

---

**EventHive** – Manage events and make ticket booking easier.
