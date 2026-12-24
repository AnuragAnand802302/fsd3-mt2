# Campus Event Registration System

Full Stack Development – MT2 Practical Examination (`fsd3-mt2`)

A web-based **Campus Event Registration System** built with React.js (Vite), Node.js, Express.js, MongoDB, and Mongoose.

- **Student Name:** ANURAG ANAND
- **Roll Number:** 2500320100254

## Live Links

- **Frontend:** https://fsd3-mt2-frontend-w64d.onrender.com/
- **Backend:** https://fsd3-mt2-0eg0.onrender.com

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

- **Database Name:** `CampusEventDB`
- **Collections:** `events`, `registrations` (`timestamps: true`)

## REST API Endpoints

### Event APIs
| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/events` | Add a new event |
| `GET` | `/api/events` | Get all events (optional `?search=<title>`) |
| `DELETE` | `/api/events/:id` | Delete an event |

### Student Registration APIs
| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/registrations` | Register a student for an event |
| `GET` | `/api/registrations` | Get all registrations with event details |

## Run Locally

### Backend
```bash
cd backend
npm install
# Add PORT and MONGO_URI to .env (see .env.example)
npm start
```

### Frontend
```bash
cd frontend
npm install
# Add VITE_API_URL to .env (see .env.example)
npm run dev
```
