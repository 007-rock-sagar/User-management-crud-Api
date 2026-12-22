# User-management-crud-Api
A lightweight user management REST API supporting `GET`, `POST`, `PATCH`, and `DELETE` operations, backed by a local JSON file via Node's native `fs` module.


![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![JSON](https://img.shields.io/badge/JSON-000000?style=for-the-badge&logo=json&logoColor=white)
![Postman](https://img.shields.io/badge/Postman-FF6C37?style=for-the-badge&logo=postman&logoColor=white)

## Features
- **Full CRUD Operations:** Create, read, update, and delete user records via RESTful endpoints.
- **File-Based Persistence:** Reads from and writes directly to a local JSON dataset using `fs.readFile` and `fs.writeFile`.
- **Hybrid Rendering:** Supports both JSON API responses (`/api/users`) and server-rendered HTML views (`/users`).
- **Request Logging:** Tracks incoming HTTP requests with timestamps, methods, and paths.

## Tech Stack
- **Runtime:** Node.js
- **Framework:** Express.js
- **Storage:** Local JSON file (`fs` module)
- **API Testing:** Postman

## API Endpoints

| Method | Endpoint | Description | Request Body |
| :--- | :--- | :--- | :--- |
| `GET` | `/users` | Render HTML list of all users | None |
| `GET` | `/api/users` | Fetch all users in JSON format | None |
| `GET` | `/api/users/:id` | Fetch a single user by ID | None |
| `POST` | `/api/users` | Create a new user | `first_name`, `last_name`, `email`, `gender`, `job_title` |
| `PATCH` | `/api/users/:id` | Update an existing user's details | Any user field(s) to update |
| `DELETE` | `/api/users/:id` | Delete a user by ID | None |

## Project Structure
```text
User-management-crud-Api/
├── index.js          # Main Express server and route definitions
├── database.json     # Local JSON file storing user records
├── package.json      # Project metadata and dependencies
└── README.md         # Project documentation
```
## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org) installed on your machine
- [Postman](https://postman.com) or cURL for testing `POST`, `PATCH`, and `DELETE` routes

### Installation & Running Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/007-rock-sagar/User-management-crud-Api.git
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
   The server will start on port `8000`:
   ```text
   Server Started at PORT 8000
   ```

## Testing with Postman
1. Open Postman and set the base URL to `http://localhost:8000`.
2. For `POST /api/users` and `PATCH /api/users/:id`, go to the **Body** tab, select **x-www-form-urlencoded**, and enter key-value pairs (`first_name`, `last_name`, `email`, `gender`, `job_title`).
