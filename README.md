# 🎟️ Event Booking System

A **Node.js + Express** backend for managing events, authentication, and admin operations.  
Built with **Prisma ORM**, **JWT authentication**, and modular route-controller structure for scalability.

---

## 🚀 Features

- **Authentication & Authorization**
  - User signup & login with **JWT tokens**
  - Middleware for protected routes
- **Event Management**
  - Create, update, delete, and list events
  - Role-based access control for admins
- **Admin Features**
  - Manage users and events
  - Dedicated admin routes
- **Database Integration**
  - **Prisma ORM** with migrations
  - PostgreSQL/MySQL support
- **Modular Codebase**
  - Organized **controllers**, **routes**, and **middlewares**
- **Environment Config**
  - `.env` file for secrets and configuration

---

## 🛠️ Tech Stack

**Backend:** Node.js, Express.js  
**Database ORM:** Prisma  
**Database:** PostgreSQL (default, configurable)  
**Authentication:** JWT (JSON Web Token)  
**Utilities:** bcrypt.js for password hashing  

---

API Endpoints
Auth Routes
Method	Endpoint	Description
POST	/api/auth/signup	Register a new user
POST	/api/auth/login	Login and get token

Event Routes
Method	Endpoint	Description
GET	/api/events	Get all events
POST	/api/events	Create new event (Admin only)
PUT	/api/events/:id	Update event (Admin only)
DELETE	/api/events/:id	Delete event (Admin only)

Admin Routes
Method	Endpoint	Description
GET	/api/admin/users	Get all users (Admin only)



