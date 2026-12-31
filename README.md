# Event Booking API

## Project Description

This is an Event Booking API built using Node.js, Express.js and MongoDB. It allows users to register, log in, view events, and make event bookings. Admins can manage venues and events.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Bcrypt
- CORS
- Bruno

## How to Run

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env` file inside the backend folder.

Add the following:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET_KEY=your_private_secret_key
```

### 3. Seed the database

```bash
npm run seed
```

### 4. Start the server

```bash
npm start
```

The API will run at:

`http://localhost:3000`

## Sample Accounts

| Role  | Email             | Password    |
| ----- | ----------------- | ----------- |
| Admin | admin@example.com | admin123    |
| User  | aisha@example.com | password123 |
| User  | ben@example.com   | password123 |

## API Routes

### Venue Routes

| Method | Route       | Access |
| ------ | ----------- | ------ |
| GET    | /venues     | Public |
| GET    | /venues/:id | Public |
| POST   | /venues     | Admin  |
| PUT    | /venues/:id | Admin  |
| DELETE | /venues/:id | Admin  |

### Event Routes

| Method | Route       | Access |
| ------ | ----------- | ------ |
| GET    | /events     | Public |
| GET    | /events/:id | Public |
| POST   | /events     | Admin  |
| PUT    | /events/:id | Admin  |
| DELETE | /events/:id | Admin  |

Event filtering is supported using category, venue, from and to query parameters.

### User Routes

| Method | Route          | Access    |
| ------ | -------------- | --------- |
| POST   | /user/register | Public    |
| POST   | /user/login    | Public    |
| GET    | /user/me       | Logged in |

### Booking Routes

| Method | Route         | Access        |
| ------ | ------------- | ------------- |
| GET    | /bookings     | Logged in     |
| GET    | /bookings/:id | Owner / Admin |
| POST   | /bookings     | Logged in     |
| PUT    | /bookings/:id | Owner         |
| DELETE | /bookings/:id | Owner / Admin |

## Authentication

The API uses JSON Web Tokens (JWT) for authentication.

Passwords are hashed using Bcrypt and are never returned in API responses.

Users can only view and manage their own bookings, while admins can view all bookings.

## API Testing

API endpoints are tested using Bruno.

The Bruno collection is available in the `bruno` folder.
