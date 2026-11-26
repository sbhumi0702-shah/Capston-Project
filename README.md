# Online Product Management System (Capstone Project)

A full-stack product management web application built with **React**, **Express.js**, **Node.js**, and **MongoDB**.

## 🚀 Features

- **Product Management:** Full CRUD (Create, Read, Update, Delete) operations.
- **Search:** Search products in real-time by product name, category, or ID.
- **Contact & Feedback:** Interactive contact form with submissions persisted in MongoDB.
- **Responsive UI:** Modern, clean, and responsive design built with React.

## 📁 Project Structure

```
├── Product-Backend/    # Express REST API, Mongoose models, MongoDB connection
└── Product-Frontend/   # React + Vite frontend application
```

## 🛠️ Tech Stack

- **Frontend:** React, React Router, Vite, Modern CSS
- **Backend:** Node.js, Express.js, CORS, Dotenv
- **Database:** MongoDB & Mongoose (local instance on `localhost:27017`, db: `product-db`)

## ⚡ Quick Start

### 1. Backend Setup
```bash
cd Product-Backend
npm install
npm run dev
```
The backend will run on `http://localhost:8080` and connect to MongoDB at `mongodb://localhost:27017/product-db`.

### 2. Frontend Setup
```bash
cd Product-Frontend
npm install
npm run dev
```
The frontend will run on `http://localhost:5173`.
