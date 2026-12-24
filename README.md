# Campus Event Registration System

Full Stack Development – MT2 Practical Examination (`fsd3-mt2`)

A web-based **Campus Event Registration System** built with React.js (Vite), Node.js, Express.js, MongoDB, and Mongoose.

## Project Structure

```text
fsd3-mt2/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── EventForm.jsx
│   │   │   ├── EventList.jsx
│   │   │   └── RegistrationForm.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Events.jsx
│   │   │   └── Registrations.jsx
│   │   ├── services/
│   │   │   ├── event.service.js
│   │   │   └── registration.service.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── Event.js
│   │   └── Registration.js
│   ├── controllers/
│   │   ├── event.controller.js
│   │   └── registration.controller.js
│   ├── routes/
│   │   ├── event.routes.js
│   │   └── registration.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── .gitignore
└── README.md
```

## Database

- Database Name: `CampusEventDB`
- Collections:
  - `events` (with `timestamps: true`)
  - `registrations` (with `timestamps: true`, unique compound index on `{ rollNumber, eventId }`)

## REST API Endpoints

### Event APIs
| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/events` | Add a new event |
| `GET` | `/api/events` | Get all events (optional `?search=<title>`) |
| `DELETE` | `/api/events/:id` | Delete an event (and its linked registrations) |

### Student Registration APIs
| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/registrations` | Register a student for an event |
| `GET` | `/api/registrations` | Get all registrations with event details |

## Setup & Execution Instructions

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file (based on `.env.example`):

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/CampusEventDB
```

Start the backend server:

```bash
npm start
```

Or for development with auto-restart:

```bash
npm run dev
```

### 2. Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file (based on `.env.example`):

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## Before Submitting to GitHub

1. Update your name and roll number in the footer inside `frontend/src/App.jsx`.
2. Ensure `.env` and `node_modules/` are NOT committed to GitHub (`.gitignore` is already configured).
3. Initialize Git, commit, and push to your `fsd3-mt2` repository:

```bash
git init
git add .
git commit -m "Initial commit: Campus Event Registration System"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

## Render Deployment Notes

- **Backend (Web Service)**:
  - Root Directory: `backend`
  - Build Command: `npm install`
  - Start Command: `npm start`
  - Environment Variables: `MONGO_URI` (your MongoDB connection string), `PORT`
- **Frontend (Static Site)**:
  - Root Directory: `frontend`
  - Build Command: `npm install && npm run build`
  - Publish Directory: `dist`
  - Environment Variables: `VITE_API_URL` (e.g. `https://<your-backend>.onrender.com/api`)
