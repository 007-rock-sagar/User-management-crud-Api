# User-management-crud-Api

A RESTful user management API built with Node.js, Express.js, and MongoDB (via Mongoose) following an MVC architecture, supporting `GET`, `POST`, `PATCH`, and `DELETE` operations with modular logging and validation middlewares.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose&logoColor=white)
![Postman](https://img.shields.io/badge/Postman-FF6C37?style=for-the-badge&logo=postman&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)

## Features
- **MVC Architecture:** Separates database connection (`connections.js`), Mongoose schemas (`models/users.js`), request handlers (`controllers/user.js`), and route definitions (`routes/user.js`) for maintainability.
- **Full CRUD Operations:** Create, read, update, and delete user records stored in MongoDB (`user-management-api` database, `users` collection).
- **Mongoose Schema & Constraints:**
  - Enforces required `first_name` and `email`, optional `last_name` and `job_title`, `gender` enum (`Male` / `Female`), unique `email` index (`409 Conflict` on duplicate key `11000`), and automatic `createdAt` / `updatedAt` timestamps.
  - Runs schema validation on updates (`runValidators: true`).
- **Modular Custom Middlewares:**
  - **File Request Logger (`middlewares/index.js`):** Logs incoming requests via `logReqRes`.
  - **Request Enrichment (`middlewares/logger.js`):** Handles custom request-logging/context middleware.
  - **Input Validation (`middlewares/validators.js`):** Validates `POST` and `PATCH` payloads before hitting Mongoose queries.
- **Hybrid Rendering:** Serves both JSON API responses (`/api/users`) and server-rendered HTML lists (`/users` showing `first_name - email`), plus sets the `X_myname` response header on `GET /api/users`.

## Tech Stack
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database & ODM:** MongoDB with Mongoose
- **API Testing:** Postman

## API Endpoints

| Method | Endpoint | Description | Request Body (`x-www-form-urlencoded`) |
| :--- | :--- | :--- | :--- |
| `GET` | `/users` | Render an HTML `<ul>` list of users (`first_name - email`) | None |
| `GET` | `/api/users` | Fetch all users from MongoDB in JSON format | None |
| `GET` | `/api/users/:id` | Fetch a single user by MongoDB `_id` | None |
| `POST` | `/api/users` | Create a new user (validated) | `first_name`, `last_name`, `email`, `gender`, `job_title` |
| `PATCH` | `/api/users/:id` | Update an existing user's details (validated) | Any allowed user field(s) to update |
| `DELETE` | `/api/users/:id` | Delete a user by MongoDB `_id` | None |

## Project Structure

```text
User-management-crud-Api/
├── controllers/
│   └── user.js         # Async CRUD controller handlers
├── middlewares/
│   ├── index.js        # File request logger (logReqRes)
│   ├── logger.js       # Request enrichment middlewares
│   └── validators.js   # POST and PATCH payload validation
├── models/
│   └── users.js        # Mongoose schema and User model
├── routes/
│   └── user.js         # Modular Express router (/api/users)
├── connections.js      # MongoDB connection helper
├── mvcindex.js         # Clean server entry point
├── package.json        # Project metadata, scripts, and dependencies
├── .gitignore          # Ignored files (node_modules, log.txt, .env)
├── LICENSE             # MIT License
└── README.md           # Documentation
```

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org) installed on your machine
- [MongoDB](https://www.mongodb.com) running locally on `mongodb://127.0.0.1:27017` (or update the connection string in `connections.js`)
- [Postman](https://www.postman.com) or cURL for testing endpoints

### Installation & Running Locally

1. **Clone the repository**
   ```bash
   git clone [https://github.com/007-rock-sagar/User-management-crud-Api.git](https://github.com/007-rock-sagar/User-management-crud-Api.git)
   cd User-management-crud-Api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```
   *(If you haven't set `"start": "nodemon index.js"` in `package.json`, run `node index.js`.)*

   The server starts on port `8000` and connects to MongoDB:
   ```text
   Server Started at PORT 8000
   MongoDB Connected
   ```

## Testing with Postman

1. Open Postman and set the base URL to `http://localhost:8000`.
2. For `POST` and `PATCH` requests, open the **Body** tab, select **`x-www-form-urlencoded`**, and enter key-value pairs (`first_name`, `last_name`, `email`, `gender`, `job_title`).

### Sample Requests & Responses

#### 1. Create a User (`POST /api/users`)
**Body (`x-www-form-urlencoded`):**
| Key | Value |
| :--- | :--- |
| `first_name` | `Sagar` |
| `last_name` | `Kumar` |
| `email` | `sagar@example.com` |
| `gender` | `Male` |
| `job_title` | `Full Stack Developer` |

**Response (`201 Created`):**
```json
{
  "status": "successfully added user Sagar Kumar",
  "id": "6769a1f2c8e4b12a34567890"
}
```

#### 2. Update a User (`PATCH /api/users/:id`)
**Body (`x-www-form-urlencoded`):** *(Use the MongoDB `_id` in the URL; do not send `id` in the body)*
| Key | Value |
| :--- | :--- |
| `job_title` | `Backend Engineer` |

**Response (`200 OK`):**
```json
{
  "status": "User updated succesfully ",
  "user": {
    "_id": "6769a1f2c8e4b12a34567890",
    "first_name": "Sagar",
    "last_name": "Kumar",
    "email": "sagar@example.com",
    "gender": "Male",
    "job_title": "Backend Engineer",
    "createdAt": "2026-12-23T17:00:00.000Z",
    "updatedAt": "2026-12-23T17:05:00.000Z"
  }
}
```

## License
This project is licensed under the [MIT License](LICENSE).
