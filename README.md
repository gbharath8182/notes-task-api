# Notes & Task Management API

The application enables users to register, authenticate, and manage their personal notes through RESTful API endpoints. It provides secure authentication, CRUD operations, request validation, filtering, sorting, pagination, and centralized error handling.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime environment |
| Express.js | Backend web framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object data modeling |
| bcrypt | Secure password hashing |
| JSON Web Token (JWT) | Authentication and authorization |
| dotenv | Environment variable management |
| Postman | API development and testing |
| Git & GitHub | Version control and source code management |

---

## Key Features

### 1. Authentication & Authorization

- User registration with username, email, and password.
- Secure password hashing using bcrypt.
- User authentication through email and password.
- JWT generation after successful login.
- Token expiration configured to one hour.
- Middleware-based protection for Notes API endpoints.

### 2. Notes Management (CRUD Operations)

The API supports all essential CRUD operations:

- **Create:** Create a new note.
- **Read:** Retrieve all personal notes or a specific note.
- **Update:** Modify an existing note.
- **Delete:** Remove a note.

Each note is associated with its respective authenticated user.

### 3. Request Validation

- Validates required fields and data types.
- Prevents empty titles and descriptions.
- Validates MongoDB ObjectIds.
- Validates due dates and completion status.
- Rejects unexpected request fields.
- Prevents empty update requests.
- Enforces schema-level validation using Mongoose.

### 4. Filtering

Retrieve notes based on specific conditions.

**Filter by title:**

```http
GET /api/notes?title=project
```

**Retrieve completed notes:**

```http
GET /api/notes?completed=true
```

**Retrieve incomplete notes:**

```http
GET /api/notes?completed=false
```

**Combine multiple filters:**

```http
GET /api/notes?title=project&completed=true
```

Title filtering supports partial and case-insensitive matching.

### 5. Sorting

Notes can be sorted using the following fields:

- `title`
- `createdAt`
- `updatedAt`

**Sort by newest first:**

```http
GET /api/notes?sortBy=createdAt&order=desc
```

**Sort by oldest first:**

```http
GET /api/notes?sortBy=createdAt&order=asc
```

**Sort alphabetically:**

```http
GET /api/notes?sortBy=title&order=asc
```

The default sorting configuration is `createdAt` in descending order.

### 6. Pagination

Pagination allows clients to retrieve notes in manageable groups.

| Parameter | Description | Default Value |
|---|---|---|
| `page` | Requested page number | 1 |
| `limit` | Number of notes per page | 10 |

The maximum permitted limit is 100 notes per request.

**Example:**

```http
GET /api/notes?page=1&limit=5
```

The API response provides pagination metadata, including:

- Total number of notes.
- Total number of pages.
- Current page.
- Number of notes per page.
- Next-page availability.
- Previous-page availability.

### 7. Security & Error Handling

- Passwords are hashed before being stored in MongoDB.
- Protected routes require valid JWT authentication.
- Users can access and manage only their own notes.
- Unauthorized requests are rejected.
- Invalid and expired tokens are handled by authentication middleware.
- Request validation prevents unsupported fields.
- Centralized error middleware provides consistent error responses.

---

## API Documentation

### Authentication Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate an existing user |

### Notes Endpoints

All Notes API endpoints require a valid JWT access token.

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/api/notes` | Create a new note |
| GET | `/api/notes` | Retrieve all notes belonging to the authenticated user |
| GET | `/api/notes/:id` | Retrieve a specific note |
| PUT | `/api/notes/:id` | Update an existing note |
| DELETE | `/api/notes/:id` | Delete a note |

### Health Check Endpoint

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Verify API server availability |

---

## Deployment

The Notes & Task Management API is deployed using Render and is publicly accessible.

**Live API Base URL:**

https://notes-task-api-fezd.onrender.com

### Health Check

Verify that the deployed API is running:

```http
GET https://notes-task-api-fezd.onrender.com/health
```

**Successful Response:**

```json
{
    "success": true,
    "message": "Notes Task API is running successfully",
    "timestamp": "..."
}
```

### Deployment Configuration

| Configuration | Platform |
|---|---|
| Backend Hosting | Render |
| Database Hosting | MongoDB Atlas |
| Deployment Branch | main |
| Runtime | Node.js |
| Environment | Production |

---

## Authentication Guide

### Step 1: Register a User

**Endpoint:**

```http
POST /api/auth/register
```

**Request Body:**

```json
{
    "username": "bharath",
    "email": "bharath@example.com",
    "password": "password123"
}
```

### Step 2: Login

**Endpoint:**

```http
POST /api/auth/login
```

**Request Body:**

```json
{
    "email": "bharath@example.com",
    "password": "password123"
}
```

After successful authentication, the API returns a JWT access token.

### Step 3: Access Protected Endpoints

Include the generated token in the `Authorization` header when accessing Notes API endpoints.

```http
Authorization: Bearer <your_jwt_token>
```

### Step 4: User-Specific Data Protection

Every note is associated with the ID of the authenticated user.

The API enforces ownership checks to ensure that:

- Users can retrieve only their own notes.
- Users can update only their own notes.
- Users can delete only their own notes.
- Attempts to access another user's note return `404 Not Found`.

---

## HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 OK | Request completed successfully |
| 201 Created | Resource created successfully |
| 400 Bad Request | Invalid request or validation error |
| 401 Unauthorized | Missing, invalid, or expired authentication token |
| 404 Not Found | Requested resource or route not found |
| 409 Conflict | Duplicate user registration |
| 500 Internal Server Error | Unexpected server-side error |

---

## Project Structure

```text
notes-task-api/
│
├── config/
│   └── database.js
│
├── controllers/
│   ├── authController.js
│   └── noteController.js
│
├── middleware/
│   ├── authMiddleware.js
│   └── errorMiddleware.js
│
├── models/
│   ├── User.js
│   └── Note.js
│
├── routes/
│   ├── authRoutes.js
│   └── noteRoutes.js
│
├── utils/
│   ├── generateToken.js
│   └── noteFilters.js
│
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

---

## Installation & Configuration

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/gbharath8182/notes-task-api.git
```

### 2. Navigate to the Project Directory

```bash
cd notes-task-api
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory and configure the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the placeholder values with your actual configuration.

**Security Note:** Keep your `.env` file private. Never commit database credentials or JWT secrets to a public repository.

### 5. Run the Development Server

```bash
npm run dev
```

### 6. Run the Production Server

```bash
npm start
```

The application establishes a MongoDB connection before starting the Express server.

By default, the local API runs at:

```text
http://localhost:5000
```

**Health Check:**

```text
http://localhost:5000/health
```

---

## API Testing

The API endpoints can be tested using Postman.

Recommended test scenarios include:

- User registration and login.
- Successful creation and retrieval of notes.
- Updating and deleting notes.
- Accessing protected endpoints without authentication.
- Testing invalid and expired JWT tokens.
- Validating request bodies and query parameters.
- Testing invalid MongoDB ObjectIds.
- Filtering and sorting notes.
- Testing pagination.
- Verifying user-specific data access and ownership restrictions.

A Postman collection is maintained with the project to support API testing.

---

## Learning Outcomes

This project provided practical experience in:

- Designing and developing RESTful APIs.
- Building backend applications using Node.js and Express.js.
- Integrating MongoDB using Mongoose.
- Implementing authentication and authorization using JWT.
- Securing passwords with bcrypt.
- Developing reusable middleware.
- Implementing CRUD operations.
- Validating API requests and handling errors.
- Implementing filtering, sorting, and pagination.
- Testing REST APIs using Postman.
- Managing source code using Git and GitHub.

---

## Project Information

| Detail | Information |
|---|---|
| Project | Notes & Task Management API |
| Category | Backend Development |
| Internship | Sapphire IQ Innovations Pvt. Ltd. |
| Backend Runtime | Node.js |
| Framework | Express.js |
| Database | MongoDB |

---