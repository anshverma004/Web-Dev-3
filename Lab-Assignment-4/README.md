# Lab 4: Secure Connect and Communication Platform

Backend application built with Node.js, Express, MongoDB, JWT, bcrypt, EventEmitter, and Socket.IO for Web Dev III (Unit 4).

## Features

- User signup and login with password hashing (`bcrypt`)
- Stateless authentication using JSON Web Tokens (`jsonwebtoken`)
- Protected routes and role-based access control (`user` and `admin`)
- Personal Notes CRUD API with ownership checks
- Event-driven logging using Node.js `EventEmitter`
- Real-time room-based chat using `Socket.IO` with a web client

## Tech Stack

- Node.js & Express.js
- MongoDB & Mongoose (`WebDev_Assgnmnt4`)
- `bcrypt` for password hashing
- `jsonwebtoken` for JWT auth
- `dotenv` for environment variables
- `socket.io` for real-time communication

## Project Structure

```text
Lab-Assignment-4/
├── public/
│   ├── app.js
│   ├── index.html
│   └── style.css
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── noteController.js
│   │   └── userController.js
│   ├── events/
│   │   └── appEvents.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── Note.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── index.js
│   │   ├── noteRoutes.js
│   │   └── protectedRoutes.js
│   ├── sockets/
│   │   └── chatSocket.js
│   └── app.js
├── package.json
└── server.js
```

## Setup and Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file in the project root:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/WebDev_Assgnmnt4
   JWT_SECRET=your_jwt_secret
   ```

3. Make sure MongoDB is running locally, then start the server:
   ```bash
   npm start
   ```
   Or run with nodemon:
   ```bash
   npm run dev
   ```

The server starts on `http://localhost:5000`.

## API Endpoints

### Auth
| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| POST | `/api/auth/signup` | Register a new user (`username`, `email`, `password`, optional `role`) |
| POST | `/api/auth/login` | Log in and receive a JWT token |

### Protected Routes (RBAC)
| Method | Endpoint | Access | Description |
| ------ | -------- | ------ | ----------- |
| GET | `/api/protected/profile` | Authenticated users | Returns decoded user profile |
| GET | `/api/protected/admin` | `admin` role only | Admin-only endpoint |

### Notes API (JWT Required)
Send the token via `Authorization: Bearer <token>` header (or `Cookie: token=<token>`).

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| POST | `/api/notes` | Create a new note (`title`, `content`) |
| GET | `/api/notes` | Get all notes owned by the logged-in user |
| GET | `/api/notes/:id` | Get a single note by ID |
| PUT | `/api/notes/:id` | Update a note by ID |
| DELETE | `/api/notes/:id` | Delete a note by ID |

## Real-Time Chat

1. Open `http://localhost:5000` in two browser tabs.
2. Enter a username and room name (e.g., `general`), then click **Join Room** in both tabs.
3. Send messages to see live updates in both tabs and chat logs in the server console.
