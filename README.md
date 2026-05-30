# TaskFlow — Task Manager App

A clean, full-stack task management app with Kanban-style board. Built with React, Node.js, Express, and MongoDB.

**Live Demo:** `https://your-app.vercel.app` *(update after deployment)*
**Backend API:** `https://your-api.onrender.com` *(update after deployment)*

---

## Features

- **Auth** — Register / Login with JWT (tokens stored in localStorage)
- **Tasks** — Create, edit, delete tasks with title + optional description
- **Stages** — Todo → In Progress → Done (change status via dropdown on each card)
- **UI** — Dark theme, 3-column Kanban board, loading skeletons, error states, responsive
- **Security** — Passwords hashed with bcrypt, protected API routes via JWT middleware

---

## Tech Stack

| Layer     | Technology                     |
|-----------|-------------------------------|
| Frontend  | React 18, React Router v6, Axios, Context API, Plain CSS |
| Backend   | Node.js, Express.js            |
| Database  | MongoDB Atlas (Mongoose)       |
| Auth      | JWT + bcryptjs                 |
| Deploy FE | Vercel                        |
| Deploy BE | Render                        |

---

## Project Structure

```
TaskManagerApp/
├── client/                  # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/      # Navbar, TaskCard, TaskForm, ProtectedRoute
│   │   ├── pages/           # Login, Register, Dashboard
│   │   ├── context/         # AuthContext (global auth state)
│   │   ├── services/        # authService.js, taskService.js (Axios calls)
│   │   └── css/             # App.css, Auth.css, Dashboard.css
│   └── vercel.json
│
└── server/                  # Express backend
    ├── config/db.js
    ├── controllers/         # authController, taskController
    ├── middleware/          # authMiddleware (JWT protect)
    ├── models/              # User.js, Task.js (Mongoose schemas)
    ├── routes/              # authRoutes, taskRoutes
    └── server.js
```

---

## Local Setup (Step by Step)

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (free)
- Git

---

### Step 1 — Clone the repo

```bash
git clone https://github.com/yourusername/task-manager-app.git
cd task-manager-app
```

---

### Step 2 — MongoDB Atlas Setup

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas) → Create free cluster
2. Create a database user (username + password)
3. Under Network Access → Add IP `0.0.0.0/0` (allow all)
4. Click Connect → Drivers → Copy connection string:
   ```
   mongodb+srv://USERNAME:PASSWORD@cluster.mongodb.net/taskmanager
   ```

---

### Step 3 — Backend Setup

```bash
cd server
npm install
```

Create a `.env` file (copy from `.env.example`):

```bash
cp .env.example .env
```

Edit `.env`:
```env
PORT=5000
MONGO_URI=mongodb+srv://USERNAME:PASSWORD@cluster.mongodb.net/taskmanager
JWT_SECRET=any_long_random_string_here
CLIENT_URL=http://localhost:3000
```

Start the backend:
```bash
npm run dev
# → Server running on http://localhost:5000
```

Test it:
```bash
curl http://localhost:5000
# → {"message":"Task Manager API running"}
```

---

### Step 4 — Frontend Setup

Open a new terminal:

```bash
cd client
npm install
```

Create `.env` file:
```bash
cp .env.example .env
```

`.env` should contain:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

Start the frontend:
```bash
npm start
# → App running on http://localhost:3000
```

---

### Step 5 — Use the App

1. Open `http://localhost:3000`
2. Click "Create one" to register
3. You'll be redirected to the Dashboard
4. Click **+ New Task** to create tasks
5. Use the **dropdown** on each card to move tasks between stages
6. Click **✎** to edit, **✕** to delete

---

## Deployment

### Deploy Backend to Render

1. Push code to GitHub
2. Go to [render.com](https://render.com) → New Web Service
3. Connect your GitHub repo, set **Root Directory** to `server`
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables:
   - `MONGO_URI` = your Atlas connection string
   - `JWT_SECRET` = your secret key
   - `CLIENT_URL` = your Vercel URL (e.g. `https://taskflow.vercel.app`)
7. Deploy → Copy the URL (e.g. `https://task-manager-api.onrender.com`)

---

### Deploy Frontend to Vercel

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com) → Import Project
3. Select your repo, set **Root Directory** to `client`
4. Add environment variable:
   - `REACT_APP_API_URL` = `https://task-manager-api.onrender.com/api`
5. Build command: `npm run build`
6. Output directory: `build`
7. Deploy

---

## API Endpoints

### Auth
| Method | Endpoint             | Body                          | Auth |
|--------|----------------------|-------------------------------|------|
| POST   | /api/auth/register   | `{name, email, password}`     | No   |
| POST   | /api/auth/login      | `{email, password}`           | No   |

### Tasks *(all require `Authorization: Bearer <token>` header)*
| Method | Endpoint         | Body                            |
|--------|------------------|---------------------------------|
| GET    | /api/tasks       | —                               |
| POST   | /api/tasks       | `{title, description?, status?}`|
| PUT    | /api/tasks/:id   | `{title?, description?, status?}`|
| DELETE | /api/tasks/:id   | —                               |

---

## Assumptions & Tradeoffs

- **Frontend-only mode**: The app fails gracefully with an error message if the backend is unreachable. No offline/local-only mode was added to keep scope clean.
- **No drag-and-drop**: Stage changes are done via dropdown select on each card. Keeps the UX simple and keyboard-accessible.
- **JWT in localStorage**: Standard approach for SPAs. For higher security, httpOnly cookies would be preferable but require more backend CORS/cookie setup.
- **No pagination**: Tasks are fetched all at once. Fine for typical personal use; would need pagination for large datasets.
- **Single user scope**: All tasks are scoped to the logged-in user. No sharing or collaboration features.
- **Plain CSS**: No Tailwind or CSS-in-JS. Makes the codebase dependency-light and easy to audit.

---

## Screenshots

*(Add screenshots here after deployment)*

---

## Author

Built by [Your Name] for the internship assignment.
