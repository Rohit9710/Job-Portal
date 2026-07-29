# JobNest – Full Stack Job Portal (MERN)

A complete job portal built with **React.js, Node.js, Express.js, and MongoDB**, styled with **Tailwind CSS**.
It supports two roles — **Recruiter** and **Job Seeker** — with JWT authentication, role-based
authorization, and a full set of REST APIs for jobs, applications, and profiles.

## Features

- JWT-based authentication (register/login) with hashed passwords (bcrypt)
- Role-based authorization: **Recruiter** and **Job Seeker** have separate permissions
- Recruiters can post, edit, delete jobs and view/manage applicants
- Job seekers can search/filter jobs, apply, track applications, and withdraw
- Profile management for both roles
- Search, filters (location, job type, keyword) and pagination on job listings
- 17 REST API endpoints across auth, jobs, applications, and profile

## Tech Stack

| Layer     | Technology                                  |
|-----------|----------------------------------------------|
| Frontend  | React.js (Vite), React Router, Tailwind CSS, Axios |
| Backend   | Node.js, Express.js                          |
| Database  | MongoDB with Mongoose                        |
| Auth      | JSON Web Tokens (JWT), bcryptjs               |

## Project Structure

```
job-portal/
├── backend/
│   ├── config/db.js
│   ├── controllers/        # authController, jobController, applicationController, profileController
│   ├── middleware/         # auth.js (JWT + roles), errorMiddleware.js
│   ├── models/              # User, Job, Application
│   ├── routes/               # authRoutes, jobRoutes, applicationRoutes, profileRoutes
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── frontend/
    ├── src/
    │   ├── api/axios.js
    │   ├── components/     # Navbar, JobCard, ProtectedRoute
    │   ├── context/AuthContext.jsx
    │   ├── pages/           # Login, Register, JobList, JobDetails, Profile,
    │   │                    # MyApplications, RecruiterDashboard, PostJob
    │   ├── App.jsx
    │   └── main.jsx
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── tailwind.config.js
    └── vite.config.js
```

## API Endpoints (17 total)

### Auth (`/api/auth`)
| Method | Endpoint       | Access  | Description             |
|--------|----------------|---------|--------------------------|
| POST   | /register      | Public  | Register a new user      |
| POST   | /login         | Public  | Login and get a JWT      |
| GET    | /me            | Private | Get current user profile |

### Jobs (`/api/jobs`)
| Method | Endpoint              | Access               | Description                  |
|--------|-----------------------|-----------------------|-------------------------------|
| POST   | /                      | Recruiter             | Create a job posting          |
| GET    | /                      | Public                | List/search/filter jobs       |
| GET    | /:id                   | Public                | Get a single job              |
| PUT    | /:id                   | Recruiter (owner)     | Update a job                  |
| DELETE | /:id                   | Recruiter (owner)     | Delete a job                  |
| GET    | /recruiter/my-jobs     | Recruiter             | Get jobs posted by this user  |

### Applications (`/api/applications`)
| Method | Endpoint            | Access                 | Description                        |
|--------|----------------------|-------------------------|--------------------------------------|
| POST   | /:jobId              | Job Seeker              | Apply to a job                       |
| GET    | /my-applications     | Job Seeker              | View own applications                |
| GET    | /job/:jobId          | Recruiter (owner)       | View applicants for a job            |
| PUT    | /:id/status          | Recruiter (owner)       | Update applicant status              |
| DELETE | /:id                 | Job Seeker (owner)      | Withdraw an application              |

### Profile (`/api/profile`)
| Method | Endpoint | Access  | Description             |
|--------|----------|---------|--------------------------|
| GET    | /        | Private | Get logged-in user profile |
| PUT    | /        | Private | Update logged-in user profile |

---

## How to Run This Project

### Prerequisites
- [Node.js](https://nodejs.org/) v18+ installed
- [MongoDB](https://www.mongodb.com/try/download/community) installed locally, **or** a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) cluster

### 1. Get the code onto your machine
Unzip the project folder you downloaded, so you have `job-portal/backend` and `job-portal/frontend`.

### 2. Set up the Backend

```bash
cd job-portal/backend
npm install
cp .env.example .env
```

Open `.env` and set your values:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/job-portal
JWT_SECRET=any_long_random_string_here
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
```
> If using MongoDB Atlas, paste your Atlas connection string as `MONGO_URI` instead.

Start the backend:
```bash
npm run dev
```
You should see `MongoDB Connected...` and `Server running on port 5000`.
Visit `http://localhost:5000` in your browser — you should see a JSON message confirming the API is running.

### 3. Set up the Frontend

Open a **new terminal window** (keep the backend running):
```bash
cd job-portal/frontend
npm install
cp .env.example .env
```

The default `.env` already points to `http://localhost:5000/api`, so no changes are needed if you used the default backend port.

Start the frontend:
```bash
npm run dev
```
Visit `http://localhost:5173` in your browser.

### 4. Try it out
1. Click **Get Started** and register once as a **Recruiter** and once as a **Job Seeker** (use two different emails, or two browser tabs — one incognito).
2. As a Recruiter: go to **Post a Job** and create a listing.
3. As a Job Seeker: browse jobs on the home page, open a job, and click **Apply Now**.
4. As the Recruiter again: go to **Dashboard → View Applicants** and update the applicant's status.
5. As the Job Seeker: check **My Applications** to see the status update.

---

## Notes for Your Resume / Demo

- This project demonstrates: REST API design, JWT authentication, role-based access control (middleware-enforced, not just UI-hidden), MongoDB schema design with relationships (Job → User, Application → Job → User), and a responsive React frontend with protected routes.
- If you deploy it (e.g. backend on Render/Railway, frontend on Vercel/Netlify, database on MongoDB Atlas), add the live link to your resume — recruiters strongly prefer a working demo link over a GitHub link alone.
- Consider adding a few seed jobs/users to your deployed version so it's not empty for viewers.
