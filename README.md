# 🎓 Student Task Manager

A full-stack **Student Task Manager** web application to help students organize tasks, track due dates, and manage completion status. Built with **React** for the frontend and **Node.js/Express** with **MongoDB** for the backend.

---

## 🚀 Features

- Add, edit, and delete tasks  
- Set task **title**, **description**, **due date**, and **status** (Pending/Completed)  
- Display all tasks in a table with easy-to-read dates and status  
- Persistent storage using MongoDB  

---

## 🛠 Tech Stack

- **Frontend:** React, Axios  
- **Backend:** Node.js, Express, Mongoose  
- **Database:** MongoDB  
- **Other:** dotenv, nodemon, cors  

---

## 💾 Installation

### 1. Clone the repository

```bash
git clone https://github.com/u2303147-byte/student-task-mgr.git
cd student-task-mgr
```

### 2. Backend Setup

```bash
cd backend
npm install
```
Create a .env file in the backend/ folder with the following content:
```ini
MONGO_URI=mongodb://127.0.0.1:27017/task
PORT=5000
```
Start the backend server:
```
npm run dev
```
The backend will run on http://localhost:5000.

### 3. Frontend Setup
```bash
cd frontend
npm install
npm start
```
The frontend will run on http://localhost:3000 and communicate with the backend API automatically.
