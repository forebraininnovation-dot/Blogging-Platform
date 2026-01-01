# Blogging Platform (Full Stack)

A full-stack **Blogging Platform** developed as part of an internship task using **Node.js**, **Express.js**, and **MongoDB**.  
The application provides secure user authentication and complete blog management following **RESTful API principles**.

---

##  Features

- User Authentication (Register & Login using JWT)
- Create Blog Posts
- Edit Blog Posts (Owner only)
- Delete Blog Posts (Owner only)
- View All Blogs
- View Single Blog Details
- RESTful API Architecture
- MongoDB Atlas Database Integration
- Simple Frontend using HTML, CSS, and JavaScript

---

##  Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

### Frontend
- HTML
- CSS
- JavaScript (Fetch API)

---

## Project Structure

blogging-platform/
│
├── config/
│ └── db.js
│
├── controllers/
│ ├── authController.js
│ └── blogController.js
│
├── middleware/
│ └── authMiddleware.js
│
├── models/
│ ├── User.js
│ └── Blog.js
│
├── routes/
│ ├── authRoutes.js
│ └── blogRoutes.js
│
├── frontend/
│ ├── index.html # Register & Login
│ ├── dashboard.html # Create, Edit, Delete Blogs
│ ├── blog.html # Single Blog View
│ ├── css/
│ │ └── style.css
│ └── js/
│ ├── auth.js
│ ├── blogs.js
│ └── singleBlog.js
│
├── .env
├── package.json
├── server.js
└── README.md


---

##  API Endpoints

### Authentication
- **POST** `/api/auth/register` → Register a new user
- **POST** `/api/auth/login` → Login user & receive JWT token

### Blogs
- **POST** `/api/blogs` → Create blog (Authenticated)
- **GET** `/api/blogs` → View all blogs
- **GET** `/api/blogs/:id` → View single blog
- **PUT** `/api/blogs/:id` → Edit blog (Owner only)
- **DELETE** `/api/blogs/:id` → Delete blog (Owner only)

---

##  Setup Instructions

### 1️⃣ Clone the Repository
```bash
git clone <your-github-repo-link>
cd blogging-platform

** Install Dependencies
npm install

** Environment Configuration

Create a .env file in the root directory:

PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/blogDB
JWT_SECRET=your_secret_key

**Run Backend Server
node server.js


Expected output:

Server running on port 5000
MongoDB Connected

** Run Frontend

Open frontend/index.html in your browser

Register → Login → Manage Blogs

** Testing

Backend APIs tested using Postman

Frontend tested via browser

Database verified using MongoDB Compass

** Short Project Explanation

This project is a full-stack Blogging Platform built using Node.js, Express.js, and MongoDB. It implements secure JWT-based authentication and allows users to create, edit, delete, and view blog posts. The backend follows a clean RESTful architecture, while the frontend interacts with the APIs using the Fetch API.