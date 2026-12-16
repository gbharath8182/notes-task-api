# Notes & Task Management API

A RESTful backend application developed using Node.js, Express.js, MongoDB, and Mongoose as part of my Backend Development Internship at Sapphire IQ Innovations Pvt. Ltd.

The project focuses on building backend fundamentals, database integration, REST API development, and CRUD operations.

## Tech Stack

- Node.js – JavaScript runtime environment
- Express.js – Backend web framework
- MongoDB – NoSQL database
- Mongoose – MongoDB object modeling
- dotenv – Environment variable management
- Postman – API testing
- Git & GitHub – Version control

## Development Progress

### Day 1 – Project Setup & Backend Initialization

- Initialized the Node.js project.
- Configured the project dependencies.
- Created the basic Express server.
- Configured environment variables using dotenv.
- Established MongoDB connection using Mongoose.
- Implemented a health check API.
- Organized the initial project structure.

### Day 2 – Database Integration & Model Creation

- Created the MongoDB database connection module.
- Designed the Note schema using Mongoose.
- Defined fields such as:
  - Title
  - Description
  - Completed
- Implemented default values for schema fields.
- Understood the difference between Mongoose Schema and Model.
- Tested model validation and database operations.

### Day 3 and Day 4– POST API Development & Testing

- Implemented the POST API to create new notes.
- Developed controller logic for handling incoming requests.
- Integrated the Mongoose model with the controller.
- Used `req.body` to retrieve client-provided data.
- Stored notes in MongoDB.
- Implemented appropriate HTTP status codes and JSON responses.
- Tested the POST API using Postman.
- Verified successful document creation in MongoDB.


## Day 5 – GET APIs Implementation

### Completed Tasks

Implemented GET endpoints to retrieve notes from MongoDB using Express.js and Mongoose.

**1. GET All Notes**

- Endpoint: `GET /api/notes`
- Retrieves all notes stored in MongoDB.
- Uses Mongoose `Note.find()` method.
- Returns all notes with HTTP status `200 OK`.

**2. GET Note by ID**

- Endpoint: `GET /api/notes/:id`
- Retrieves a specific note using its MongoDB ObjectId.
- Uses Mongoose `Note.findById()` method.
- Returns `404 Not Found` if the note does not exist.

### Validation & Error Handling

- Validates MongoDB ObjectId format.
- Returns `400 Bad Request` for invalid IDs.
- Returns `404 Not Found` when a note does not exist.
- Handles unexpected server errors with `500 Internal Server Error`.

### Concepts Learned

- Express.js GET routes.
- Dynamic route parameters using `req.params`.
- Mongoose `find()` and `findById()` methods.
- MongoDB ObjectId validation.
- HTTP status codes and error handling.
- Router and Controller integration.

### Testing

Successfully tested both GET endpoints using Postman.

Verified:
- Retrieving all notes.
- Retrieving an individual note by ID.
- Handling invalid MongoDB IDs.
- Handling non-existing notes.



## Day 6 – PUT API (Update Notes)
### Objective
Implemented the PUT API to update an existing note using its MongoDB ID.

### API Endpoint

- **Method:** PUT
- **Endpoint:** `/api/notes/:id`
- **Example:** `http://localhost:5000/api/notes/NOTE_ID`

### Request Body

```json
{
  "title": "Learn Node.js",
  "description": "Understanding Express and MongoDB",
  "completed": true
}
```

### Features Implemented

- Retrieve the note ID using `req.params`.
- Receive updated information using `req.body`.
- Update the note using Mongoose `findByIdAndUpdate()`.
- Return the updated document using `new: true`.
- Enable schema validation using `runValidators: true`.
- Handle cases where the requested note does not exist.
- Handle server errors.

### Concepts Learned

- HTTP PUT method
- URL parameters (`req.params`)
- Request body (`req.body`)
- Mongoose `findByIdAndUpdate()`
- MongoDB document updates
- HTTP status codes (200, 404, 500)

### Testing

Tested the PUT API using Postman and verified that updated data was correctly reflected in MongoDB.


## Day 7 – DELETE API (Delete Notes)

### Objective
Implemented the DELETE API to remove an existing note from the MongoDB database using its unique ID.

### API Endpoint

- **Method:** DELETE
- **Endpoint:** `/api/notes/:id`
- **Example:** `http://localhost:5000/api/notes/NOTE_ID`

### Implementation

Used Mongoose's built-in `findByIdAndDelete()` method to find and delete a note using its MongoDB `_id`.

### Features Implemented

- Retrieve the note ID using `req.params`.
- Delete the note using `Note.findByIdAndDelete()`.
- Return a 404 status if the requested note does not exist.
- Return a 200 status after successful deletion.
- Handle unexpected errors using `try...catch`.
- Return the deleted document in the response.

### Example Success Response

```json
{
  "success": true,
  "message": "Note deleted successfully",
  "data": {
    "_id": "NOTE_ID",
    "title": "Learn Node.js",
    "description": "Understanding Express and MongoDB",
    "completed": false
  }
}
```

### HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 | Note deleted successfully |
| 404 | Note not found |
| 500 | Internal server error |

### Testing

Tested the DELETE endpoint using Postman.

Verified that:
- Existing notes are deleted successfully.
- Non-existing note IDs return a 404 response.
- Deleted notes no longer appear in the GET all notes endpoint.

### Concepts Learned

- HTTP DELETE method
- Mongoose `findByIdAndDelete()`
- URL parameters (`req.params`)
- JavaScript `try...catch`
- HTTP status codes

## Day 8 – API Request Validation

Implemented request-level validation for the POST and PUT APIs.

### POST API Validation
- Validates that the title is a string.
- Checks that the title is not empty.
- Validates that the description is a string.
- Checks that the description is not empty.
- Validates the completed field as a Boolean.
- Handles Mongoose schema validation errors.

### PUT API Validation
- Validates MongoDB ObjectId format.
- Prevents empty update requests.
- Validates title type when provided.
- Validates description type when provided.
- Validates completed as a Boolean when provided.
- Supports partial updates.
- Handles Mongoose validation errors.

### Error Handling
- Returns `400 Bad Request` for invalid input.
- Returns `404 Not Found` when a note does not exist.
- Returns `500 Internal Server Error` for unexpected server errors.

### Testing
Tested API validation scenarios using Postman.

### Next Steps
- Implement restricted field validation.
- Handle unknown fields.
- Review DELETE API error handling.
- Review error responses across all CRUD APIs.


## Day 9 – CRUD Validation and Error Handling

### Work Completed

Improved the Notes API by implementing input validation and strengthening error handling across all CRUD operations.

### 1. Input Validation
- Validated required fields (`title` and `description`).
- Checked data types for all input fields.
- Prevented empty titles and descriptions.
- Validated optional `dueDate` values.
- Validated the Boolean type of the `completed` field.

### 2. Unknown Field Validation
- Implemented an allowed-fields list.
- Rejected requests containing unsupported fields.
- Returned appropriate HTTP 400 responses for invalid requests.

### 3. CRUD Error Handling
- Handled invalid MongoDB ObjectIds.
- Handled requests for notes that do not exist.
- Added validation error handling.
- Added server-side error logging.
- Returned appropriate HTTP status codes and structured JSON responses.

### 4. API Testing
Tested the following scenarios using Postman:
- Valid and invalid input data.
- Missing required fields.
- Empty request bodies.
- Unknown fields.
- Invalid note IDs.
- Updating individual and multiple fields.
- Optional due-date handling.
- Deleting existing and nonexistent notes.

### Key Learning Outcomes
- Understanding request validation in Express.js.
- Working with Mongoose schema validation.
- Understanding HTTP status codes (200, 201, 400, 404, 500).
- Implementing centralized patterns for API error responses.
- Understanding how to protect APIs from unexpected request fields.



## Day 10

## Filtering Notes

The API supports filtering notes using query parameters.

### 1. Filter by Title

Search notes using a title keyword.

**Endpoint:**
`GET /api/notes?title=project`

- Uses MongoDB `$regex` for partial matching.
- Uses `$options: 'i'` for case-insensitive searching.
- Matches titles containing the given keyword.

### 2. Filter by Completion Status

Retrieve notes based on their completion status.

**Completed notes:**
`GET /api/notes?completed=true`

**Incomplete notes:**
`GET /api/notes?completed=false`

### 3. Combined Filtering

Multiple filters can be applied in a single request.

**Example:**
`GET /api/notes?title=project&completed=true`

This retrieves notes whose titles contain "project" and whose completion status is true.

### 4. Input Validation

- Empty or whitespace-only title values are rejected.
- The completed parameter accepts only `true` or `false`.
- Invalid filter values return HTTP 400 Bad Request



## Day 11

## Sorting Notes

The API supports sorting notes using query parameters.

### 1. Sort by Creation Date

**Newest first:**
`GET /api/notes?sortBy=createdAt&order=desc`

**Oldest first:**
`GET /api/notes?sortBy=createdAt&order=asc`

### 2. Sort by Title

**Alphabetical order (A–Z):**
`GET /api/notes?sortBy=title&order=asc`

**Reverse alphabetical order (Z–A):**
`GET /api/notes?sortBy=title&order=desc`

### 3. Sort by Updated Date

`GET /api/notes?sortBy=updatedAt&order=desc`

Retrieves recently updated notes first.

### 4. Default Sorting

If sorting parameters are not provided, the API automatically sorts notes by `createdAt` in descending order (newest first).

### 5. Sorting Validation

- Supported sort fields: `title`, `createdAt`, `updatedAt`.
- Supported sorting orders: `asc` and `desc`.
- Invalid sort fields return HTTP 400 Bad Request.
- Invalid sorting orders return HTTP 400 Bad Request.

### 6. Combined Filtering and Sorting

Filtering and sorting can be used together.

**Example:**

`GET /api/notes?title=project&completed=true&sortBy=createdAt&order=desc`

This retrieves completed notes containing "project" in their title and sorts them by creation date, newest first.





## Pagination

The Notes API supports pagination to retrieve notes in smaller groups instead of returning all notes at once.

### Query Parameters

| Parameter | Description | Default |
|---|---|---|
| page | Specifies which page to retrieve | 1 |
| limit | Specifies the number of notes per page | 10 |

### Examples

**Get the first page:**
```http
GET /api/notes?page=1&limit=5
```

**Get the second page:**
```http
GET /api/notes?page=2&limit=5
```

**Get notes using default pagination:**
```http
GET /api/notes
```

Pagination helps improve API performance and makes handling large datasets easier.





## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check server status |
| POST | `/api/notes` | Create a new note |
| GET | `/api/notes` | Retrieve all notes (planned/in progress) |
| GET | `/api/notes/:id` | Retrieve a specific note (upcoming) |
| PUT | `/api/notes/:id` | Update a note (upcoming) |
| DELETE | `/api/notes/:id` | Delete a note (upcoming) |

## Project Structure

```text
notes-task-api/
│
├── config/
│   └── database.js
│
├── controllers/
│   └── noteController.js
│
├── models/
│   └── Note.js
│
├── routes/
│   └── noteRoutes.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## Installation & Setup

1. Clone the repository:

```bash
git clone https://github.com/gbharath8182/notes-task-api.git
```

2. Navigate to the project directory:

```bash
cd notes-task-api
```

3. Install dependencies:

```bash
npm install
```

4. Configure environment variables in a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

5. Start the server:

```bash
node server.js
```

## Learning Outcomes

- Understanding RESTful API architecture.
- Working with Node.js and Express.js.
- Integrating MongoDB with backend applications.
- Understanding Mongoose schemas and models.
- Implementing controllers and routes.
- Handling HTTP requests and responses.
- Testing APIs using Postman.
- Understanding Git and GitHub workflows.

## Future Enhancements

- Complete CRUD operations.
- Input validation and error handling.
- Filtering and sorting notes.
- Pagination.
- Improved API response handling.

---

**Developed by:** Bharath Kumar

**Internship:** Backend Development Internship

**Organization:** Sapphire IQ Innovations Pvt. Ltd.