# 🎮 Kanban Game Manager

A full-stack Kanban-style game tracker built from scratch. Track games across three stages — **Not Started**, **Started**, and **Completed** — with per-user data isolation, JWT authentication, and a clean cyberpunk-themed UI.

---

## What This Project Does

You add games you want to play, score them by how badly you want to play them (WTP score), and track their progress as you move through them. Each card holds relevant stats depending on its stage — WTP score when not started, completion percentage and hours spent when in progress, and a final rating when done.

Everything is tied to a user account. Multiple users can use the same app with completely isolated data — your games are yours alone.

---

## Tech Stack

**Backend**
- FastAPI
- SQLAlchemy ORM
- SQLite
- JWT (PyJWT) for authentication
- Passlib + bcrypt for password hashing

**Frontend**
- React
- React Router DOM
- Plain CSS (no UI libraries)

---

## Features

- User registration and login with JWT auth
- Protected routes — dashboard inaccessible without a valid token
- Add games with a Want-To-Play score
- Move cards across columns (Not Started → Started → Completed)
- Edit card details inline via click-to-open modals
- Delete games
- Not Started column sorted by WTP score descending
- Multi-user support with full data isolation via foreign keys

---

## What I Built and Learned

This was my first real backend project — not a tutorial, built from scratch.

Going in, I knew basic Python and had done some frontend work. Coming out, I understand how a full-stack system actually fits together.

**Things that clicked:**
- Why JWTs exist and how token-based auth actually works end to end — the moment it made sense was realizing the token is just a "wristband" the server checks on every request
- Why a single `games` table with a `status` column beats three separate tables — moving a card is one `UPDATE` instead of a DELETE + INSERT across tables
- SQLAlchemy ORM — writing Python objects instead of raw SQL and having the DB just work
- How `Depends()` in FastAPI lets you inject auth and DB sessions cleanly into every endpoint

**Things I struggled with:**
- Understanding why `Depends()` only works in function parameters, not inside the body
- The bcrypt version incompatibility with Python 3.14 — that one took a minute
- Wrapping my head around why every game endpoint needs the token — once the multi-user isolation concept clicked, it all made sense

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/users/` | Register a new user |
| POST | `/login/` | Login and receive JWT token |
| GET | `/games/` | Get all games for current user |
| POST | `/games/` | Add a new game |
| PATCH | `/games/{id}` | Update game fields |
| PATCH | `/games/{id}/status` | Move card to next column |
| DELETE | `/games/{id}` | Delete a game |

---

## Running Locally

**Backend**
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

**Frontend**
```bash
cd frontend
npm install
npm run dev
```

---

## What's Next

This is project 1 of 4 I'm building this month. Next up — a Job Application Tracker with the same auth system but using PostgreSQL and a React frontend with drag-and-drop via dnd-kit.
