# TaskFlow — Task Manager

A full-stack task management application built with **React** (frontend) and **Node.js / Express** (backend). Supports creating, viewing, editing, completing, deleting, and filtering tasks.

---

## Tech Stack

| Layer    | Technology                        |
|----------|-----------------------------------|
| Frontend | React 18, plain CSS               |
| Backend  | Node.js, Express 4                |
| Storage  | In-memory (no database required)  |
| Docker   | Optional — docker-compose setup   |

---

## Project Structure

```
task-manager/
├── backend/
│   ├── controllers/
│   │   └── tasks.js        # Route handler logic
│   ├── routes/
│   │   └── tasks.js        # Express router
│   ├── store/
│   │   └── tasks.js        # In-memory data store
│   ├── server.js           # Express app entry point
│   ├── package.json
│   └── Dockerfile
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── api/
│   │   │   └── tasks.js    # API fetch helpers
│   │   ├── components/
│   │   │   ├── FilterBar.js
│   │   │   ├── TaskForm.js
│   │   │   ├── TaskItem.js
│   │   │   └── TaskList.js
│   │   ├── hooks/
│   │   │   └── useTasks.js # Custom React hook
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   ├── package.json
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

---

## Prerequisites

- **Node.js** v16 or higher
- **npm** v7 or higher
- *(Optional)* Docker & Docker Compose for containerised setup

---

## Setup & Run (Manual)

### 1. Clone / unzip the project

```bash
unzip task-manager.zip
cd task-manager
```

### 2. Start the Backend

```bash
cd backend
npm install
npm start
```

The API will be available at **http://localhost:5000**

> Use `npm run dev` instead of `npm start` if you want auto-reload via nodemon during development.

### 3. Start the Frontend

Open a **new terminal tab**, then:

```bash
cd frontend
npm install
npm start
```

The app will open automatically at **http://localhost:3000**

---

## Setup & Run (Docker)

From the project root:

```bash
docker-compose up --build
```

| Service  | URL                        |
|----------|----------------------------|
| Frontend | http://localhost:3000       |
| Backend  | http://localhost:5000       |

To stop:

```bash
docker-compose down
```

---

## API Reference

Base URL: `http://localhost:5000`

### `GET /tasks`

Returns all tasks. Optionally filter by status.

**Query params:**

| Param    | Values                    | Description           |
|----------|---------------------------|-----------------------|
| `status` | `completed`, `incomplete` | Filter by task status |

**Response:**
```json
{
  "tasks": [
    {
      "id": "uuid",
      "title": "My task",
      "completed": false,
      "createdAt": "2024-01-15T10:00:00.000Z"
    }
  ],
  "count": 1
}
```

---

### `POST /tasks`

Creates a new task.

**Request body:**
```json
{ "title": "New task title" }
```

**Response (201):**
```json
{
  "task": {
    "id": "uuid",
    "title": "New task title",
    "completed": false,
    "createdAt": "2024-01-15T10:00:00.000Z"
  }
}
```

**Validation errors (400):**
- Title is missing or empty
- Title exceeds 200 characters

---

### `PATCH /tasks/:id`

Updates a task's `completed` status and/or `title`.

**Request body (at least one field required):**
```json
{ "completed": true }
```
or
```json
{ "title": "Updated title" }
```
or both.

**Response (200):** Updated task object.

**Error (404):** Task not found.

---

### `DELETE /tasks/:id`

Deletes a task by ID.

**Response (200):**
```json
{ "message": "Task deleted successfully.", "id": "uuid" }
```

**Error (404):** Task not found.

---

## How to Use the App

1. **Add a task** — Type in the input field at the top and click **+ Add Task** (or press Enter).
2. **Complete a task** — Click the checkbox on the left of any task to toggle its completion.
3. **Edit a task** — Hover over a task and click the **pencil icon** to edit the title inline.
4. **Delete a task** — Hover over a task and click the **trash icon** to remove it.
5. **Filter tasks** — Use the **All / Active / Completed** tabs to filter the list.
6. **Stats** — The filter bar shows a live count of active and completed tasks.

---

## Assumptions & Trade-offs

- **In-memory storage**: Tasks are stored in memory for simplicity, so they reset when the server restarts. Switching to a database (e.g. SQLite or MongoDB) would be a straightforward next step — only `store/tasks.js` would need to change.
- **No authentication**: The app is single-user by design, matching the scope of the assignment.
- **No pagination**: Task list is unbounded; acceptable for a small exercise.
- **Proxy in development**: The React dev server proxies `/tasks` calls to `localhost:5000` via the `"proxy"` field in `frontend/package.json`, so no CORS issues during development.
- **Docker**: The frontend Docker image builds a production bundle served via nginx, while local development uses `react-scripts start` for hot reload.

---

## Notes

- Sample tasks are pre-loaded on first run so you can see the UI immediately.
- All API errors return a consistent `{ "error": "..." }` JSON shape.
- The frontend shows loading skeletons while fetching and a retry button on network errors.
