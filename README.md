Student Profile Management System

A backend-based Student Profile Management System developed using Node.js, Express.js, and MongoDB.

Project Description

This project provides a secure backend system for student registration, login, authentication, and profile management using REST APIs.

Features

- User Registration
- Secure Login
- Password Hashing using bcryptjs
- JWT Authentication
- Protected Profile API
- MongoDB Database Integration
- Environment Variable Configuration

Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- dotenv

Project Structure

- config/ – Database configuration
- middleware/ – Authentication middleware
- models/ – Database models
- routes/ – API routes
- server.js – Main application file

Installation and Setup

1. Clone the repository.

2. Install dependencies:
   
   "npm install"

3. Create a ".env" file in the project root and configure:
   
   "MONGO_URI=your_mongodb_connection_string"
   
   "JWT_SECRET=your_secret_key"
   
   "PORT=5000"

4. Start the server:
   
   "node server.js"

API Endpoints

Method| Endpoint| Description
POST| /api/auth/register| Register user
POST| /api/auth/login| Login user
GET| /api/auth/profile| Get protected profile

Security

Passwords are hashed before storage, and JWT tokens are used to protect authenticated routes.

Team Members

- Rohit Kushwah
- Bhanu Pratap
- Priyanshu Rajput

Project Status

Authentication Module Completed.
