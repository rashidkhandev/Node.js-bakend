# Node.js-bakend — Express Auth & Student API

RESTful backend service built with **Node.js**, **Express 5**, **MongoDB**, and **Mongoose**, featuring JWT authentication, bcryptjs password hashing, and protected student CRUD routes.

## Project Structure

```
src/
  app.js                Express app entry point & route mounting
  config/db.js          MongoDB connection setup
  constants/index.js    Environment variable exports
  controllers/auth/     register, login, getProfile, deleteAccount
  middleware/auth.js    JWT verification middleware
  models/               User & Student Mongoose schemas
  routes/               /api/auth & /api/students routers
```

## Endpoints

- `GET /api` — Health check
- `POST /api/auth/register` — Register user
- `POST /api/auth/login` — Authenticate & issue JWT
- `GET /api/auth/profile` — Fetch authenticated user profile
- `DELETE /api/auth/account` — Delete user account
- `/api/students` — Student management routes

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and configure `PORT`, `MONGO_URI`, and `JWT_SECRET`.
3. Start development server:
   ```bash
   npm run dev
   ```

---
Author: **Muhammad Rashid** ([@rashidkhandev](https://github.com/rashidkhandev))
