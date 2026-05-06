
# Task Manager CRUD API (Task03)

Task Manager backend built with Node.js and Express. It provides a REST API to create, read, update, and delete tasks using in-memory storage (no database).

## Requirements Coverage

This project implements the Task03 requirements:

- Node.js + Express backend
- CRUD operations for tasks
- In-memory storage (resets on server restart)
- Task model with:
	- `id` (unique identifier)
	- `title` (required)
	- `description` (optional)
	- `status` (`To Do`, `In Progress`, `Completed`)
- Error handling with consistent JSON responses
- Optional features included:
	- Validation for create/update
	- Filtering, sorting, and searching
	- Status-only update endpoint

## Tech Stack

- Node.js
- Express
- uuid

## Project Structure

```
src/
	server.js               Express app bootstrap
	store.js                In-memory task store
	routes/
		tasks.js              Task CRUD routes
	middleware/
		validate.js           Validation middleware
```

## Setup and Run

1) Install dependencies:

```bash
npm install
```

2) Start the server:

```bash
npm start
```

The API runs at `http://localhost:3000` by default.

Optional (development with auto-reload):

```bash
npm run dev
```

## Task Model

Each task returned by the API has the following structure:

```json
{
	"id": "uuid",
	"title": "string",
	"description": "string | null",
	"status": "To Do | In Progress | Completed",
	"createdAt": "ISO-8601 timestamp",
	"updatedAt": "ISO-8601 timestamp"
}
```

## API Endpoints

Base path: `/api/tasks`

- `GET /api/tasks`
	- List all tasks
	- Query params:
		- `status` (filter): `To Do` | `In Progress` | `Completed`
		- `search` (case-insensitive search in title/description)
		- `sort`: `createdAt` | `updatedAt` | `title` | `status`
		- `order`: `asc` | `desc`

- `GET /api/tasks/:id`
	- Get one task by id

- `POST /api/tasks`
	- Create a task

- `PUT /api/tasks/:id`
	- Full update (replace provided fields)

- `PATCH /api/tasks/:id`
	- Partial update (update only provided fields)

- `PATCH /api/tasks/:id/status`
	- Update only the `status`

- `DELETE /api/tasks/:id`
	- Delete a task

## Validation Rules

- Create (`POST /api/tasks`)
	- `title` is required and must be a non-empty string
	- `status` is optional but must be one of: `To Do`, `In Progress`, `Completed`

- Update (`PUT`/`PATCH /api/tasks/:id`)
	- At least one of `title`, `description`, `status` must be provided
	- If `title` is provided, it must be a non-empty string
	- If `status` is provided, it must be one of: `To Do`, `In Progress`, `Completed`

## Error Handling

Errors return a consistent response shape:

```json
{
	"success": false,
	"message": "Descriptive error message"
}
```

Common status codes:

- `400` Validation error
- `404` Task not found
- `500` Internal server error

## Testing with Postman

1) Start the server with `npm start`.

2) Create a Postman Environment (recommended):

- Create environment variables:
	- `baseUrl` = `http://localhost:3000`
	- `taskId` = (empty)

3) Create a collection and add these requests.

Request A: List tasks

- Method: `GET`
- URL: `{{baseUrl}}/api/tasks`

Request B: Create task

- Method: `POST`
- URL: `{{baseUrl}}/api/tasks`
- Header: `Content-Type: application/json`
- Body (raw JSON):

```json
{
	"title": "Postman test task",
	"description": "Created from Postman",
	"status": "To Do"
}
```

- Tests tab (stores id into `taskId`):

```javascript
const json = pm.response.json();
pm.environment.set("taskId", json.data.id);
```

Request C: Get task by id

- Method: `GET`
- URL: `{{baseUrl}}/api/tasks/{{taskId}}`

Request D: Full update

- Method: `PUT`
- URL: `{{baseUrl}}/api/tasks/{{taskId}}`
- Header: `Content-Type: application/json`
- Body:

```json
{
	"title": "Postman test task updated",
	"description": "Updated using PUT",
	"status": "In Progress"
}
```

Request E: Partial update

- Method: `PATCH`
- URL: `{{baseUrl}}/api/tasks/{{taskId}}`
- Header: `Content-Type: application/json`
- Body:

```json
{ "status": "Completed" }
```

Request F: Delete

- Method: `DELETE`
- URL: `{{baseUrl}}/api/tasks/{{taskId}}`

Request G: Confirm delete

- Method: `GET`
- URL: `{{baseUrl}}/api/tasks/{{taskId}}`
- Expected: `404`

## Quick Smoke Test (curl)

```bash
# Create a task
curl -s -X POST http://localhost:3000/api/tasks \
	-H 'Content-Type: application/json' \
	-d '{"title":"curl task","description":"created via curl","status":"To Do"}'

# List tasks
curl -s http://localhost:3000/api/tasks
```

