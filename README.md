# Expense Tracker - MERN Stack

A full-stack expense tracking application built with MongoDB, Express.js, React, and Node.js.

## Features

- Track income and expenses
- View transaction history
- Real-time balance calculation
- RESTful API backend
- Responsive UI with React

## Tech Stack

**Frontend:**
- React with Vite
- Axios for API calls

**Backend:**
- Node.js & Express.js
- MongoDB with Mongoose
- RESTful API architecture

## Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account or local MongoDB instance
- Git

## Installation

### 1. Clone the repository
```bash
git clone https://github.com/P-R-ROHITH/MERN_stack.git
cd MERN_stack

cd backend
npm install

API Endpoints
GET /api/transactions - Get all transactions
POST /api/transactions - Create new transaction
DELETE /api/transactions/:id - Delete transaction

Project Structure

Expense_Tracker/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   ├── routes/
│   ├── index.js
│   ├── package.json
│   └── .env (create this)
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
└── README.md
