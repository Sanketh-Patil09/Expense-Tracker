# Full-Stack Expense Tracker

A modern, SaaS-style personal finance tracker built with the MERN stack (MongoDB, Express, React, Node.js) and Tailwind CSS.

## 🚀 Getting Started

Follow these instructions to run the project locally.

### Prerequisites
- Node.js (v16+)
- MongoDB Atlas account (or local MongoDB)

### 1. Backend Setup

1. Open a terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the `backend/` directory based on the `.env.example`:
   ```bash
   touch .env
   ```
   Add the following variables to your `backend/.env`:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string_here
   JWT_SECRET=your_super_secret_jwt_key
   ```

4. Start the backend server:
   ```bash
   npm run dev
   ```
   *The server will run on http://localhost:5000*

### 2. Frontend Setup

1. Open a new terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the frontend development server:
   ```bash
   npm run dev
   ```
   *The app will run on http://localhost:5173*

---

## 📚 API Documentation

### Auth Routes (`/api/auth`)
- `POST /register`: Register a new user. Body: `{ name, email, password }`
- `POST /login`: Authenticate user and get JWT. Body: `{ email, password }`

### Transaction Routes (`/api/transactions`) - *Requires Auth Token*
- `GET /`: Get all transactions for the logged-in user.
- `POST /`: Add a new transaction. Body: `{ type, amount, category, date, notes }`
- `DELETE /:id`: Delete a specific transaction.

### Budget Routes (`/api/budgets`) - *Requires Auth Token*
- `GET /`: Get budgets (optional query `?month=YYYY-MM`).
- `POST /`: Set/update a budget. Body: `{ category, limit, month }`

### Dashboard Route (`/api/dashboard`) - *Requires Auth Token*
- `GET /`: Get aggregated dashboard data including total balance, pie chart data, and line chart data.

---

## 🌟 Features
- JWT Authentication
- Clean, responsive UI with Tailwind CSS
- Data Visualization with Recharts
- Budget tracking with progress bars
- Search and filter transactions

## 🧪 Dummy Data to test
1. Register a new user from the frontend UI.
2. Go to "Transactions" or use the "New Transaction" button.
3. Add a few incomes (e.g., "Salary" $5000).
4. Add a few expenses (e.g., "Housing" $1200, "Food" $400).
5. Go to the "Budget" page and set a $500 limit for "Food".
6. View the Dashboard to see your trends!

---

## 🌍 Hosting & Production Deployment

The project is designed to be easily hosted on a single domain (e.g., via platforms like Render, Heroku, or DigitalOcean) where the Express backend serves the React frontend statically.

### Steps for Deployment

1. **Build the Frontend:**
   Navigate to the `frontend` directory and build the Vite app for production:
   ```bash
   cd frontend
   npm install
   npm run build
   ```
   *This creates a `dist` folder inside `frontend` containing the optimized static assets.*

2. **Configure Environment Variables on your Host:**
   Set the following environment variables in your hosting provider's dashboard:
   - `NODE_ENV=production`
   - `PORT=5000` (or whatever your host provides)
   - `MONGO_URI=your_production_mongodb_connection_string`
   - `JWT_SECRET=your_super_secret_production_key`

3. **Start the Production Server:**
   Navigate to the `backend` directory, ensure dependencies are installed, and run:
   ```bash
   cd backend
   npm install
   node server.js
   ```
   
*Note: Because `NODE_ENV` is set to `production`, the backend server automatically serves the frontend `dist` files and routes all unknown requests to `index.html`, making it function seamlessly as a Single Page Application on one domain!*
