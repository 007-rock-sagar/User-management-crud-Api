# User-management-crud-Api

A lightweight user management REST API supporting `GET`, `POST`, `PATCH`, and `DELETE` operations, backed by a local JSON file via Node's native `fs` module and modular Express middlewares.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![JSON](https://img.shields.io/badge/JSON-000000?style=for-the-badge&logo=json&logoColor=white)
![Postman](https://img.shields.io/badge/Postman-FF6C37?style=for-the-badge&logo=postman&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)

## Features
- **Full CRUD Operations:** Create, read, update, and delete user records via RESTful endpoints.
- **Modular Custom Middlewares:**
  - **Request Logging (`middlewares/logger.js`):** Tracks incoming HTTP requests with timestamps, IP addresses, HTTP methods, and paths in `log.txt`.
  - **Input Validation (`middlewares/validators.js`):** Validates required fields, email formatting, and allowed keys on `POST` and `PATCH` requests, returning clean `400 Bad Request` errors before touching the database.
- **File-Based Persistence:** Reads from and writes directly to a local JSON dataset using `fs.readFile` and `fs.writeFile`.
- **Hybrid Rendering:** Supports both JSON API responses (`/api/users`) and server-rendered HTML views (`/users`).

## Tech Stack
- **Runtime:** Node.js
- **Framework:** Express.js
- **Storage:** Local JSON file (`database.json` via `fs` module)
- **API Testing:** Postman

## API Endpoints

| Method | Endpoint | Description | Request Body (`x-www-form-urlencoded`) |
| :--- | :--- | :--- | :--- |
| `GET` | `/users` | Render an HTML `<ul>` list of all users | None |
| `GET` | `/api/users` | Fetch all users in JSON format | None |
| `GET` | `/api/users/:id` | Fetch a single user by numeric ID | None |
| `POST` | `/api/users` | Create a new user (validated) | `first_name`, `last_name`, `email`, `gender`, `job_title` |
| `PATCH` | `/api/users/:id` | Update an existing user's details (validated) | Any allowed user field(s) to update |
| `DELETE` | `/api/users/:id` | Delete a user by ID | None |

## Project Structure

```text
User-management-crud-Api/
├── middlewares/
│   ├── logger.js       # Custom request-logging and context middleware
│   └── validators.js   # Route-level validation for POST and PATCH payloads
├── index.js            # Main Express server and route definitions
├── database.json       # Local JSON file storing user records
├── package.json        # Project metadata and dependencies
├── .gitignore          # Ignored files (node_modules, log.txt, .env)
├── LICENSE             # MIT License
└── README.md           # Project documentation
```

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org) installed on your machine
- [Postman](https://www.postman.com) or cURL for testing `POST`, `PATCH`, and `DELETE` routes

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
   node index.js
   ```
   *(Or use `npm start` if you have `"start": "node index.js"` in your `package.json` scripts.)*

   The server will start on port `8000`:
   ```text
   Server Started at PORT 8000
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

**Response (`201 Created` / `200 OK`):**
```json
{
  "status": "successfully added user Sagar Kumar with user id 1001"
}
```

#### 2. Update a User (`PATCH /api/users/1`)
**Body (`x-www-form-urlencoded`):** *(Do not include `id` in the body)*
| Key | Value |
| :--- | :--- |
| `job_title` | `Forward Deployed Developer` |

**Response (`200 OK`):**
```json
{
  "status": "User updated successfully",
  "user": {
    "id": 1,
    "first_name": "Sagar",
    "last_name": "Kumar",
    "email": "sagar@example.com",
    "gender": "Male",
    "job_title": "Forward Deployed Developer"
  }
}
```

## License
This project is licensed under the [MIT License](LICENSE).
