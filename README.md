# Lumina Finance - Expense Tracker

Lumina Finance is a premium, full-stack personal finance application built using the MERN stack (MongoDB, Express, React, Node.js) and styled with Tailwind CSS v4. It features a highly aesthetic "glassmorphism" dark theme and provides users with powerful tools to track their financial health, visualize spending habits, and manage monthly budgets.

---

## 🌟 Complete Functionality

### 1. Dashboard & Analytics
- **Dynamic Metrics**: Instantly calculates and displays Total Balance, Total Income, and Total Expenses based on the user's financial history.
- **Visual Data**: Integrates `Recharts` to provide a Neon Pie Chart (breaking down expenses by category) and a Line Chart (tracking the Income vs. Expense trend over the last 6 months).
- **AI Insights**: Automatically generates a localized insight string (e.g., "Warning: You are spending more than you earn this period") based on the current financial ratio.

### 2. Transaction Management
- **Full CRUD Operations**: Users can add, view, and delete transactions.
- **Categorization**: Transactions are classified as either 'Income' or 'Expense' and mapped to specific categories (e.g., Housing, Food, Entertainment).
- **Filtering & Search**: Transactions can be searched by text (checking both `category` and `notes`) and filtered by type (All, Income Only, Expense Only).
- **Mock Advanced AI Capabilities**: The transaction form includes placeholders for "Scan Receipt" and "Voice Input" which simulate extracting financial data from images/audio.

### 3. Budget Planner
- **Category Limits**: Users can set a strict numerical limit on specific expense categories for a given month.
- **Progress Tracking**: The app calculates total expenses against the defined limit and renders a visual, color-coded progress bar (Emerald = Safe, Amber = Warning, Rose = Exceeded).

### 4. Authentication
- **Secure Access**: Built with JWT (JSON Web Tokens) to ensure routes and data are fully protected. Users can only fetch and modify their own financial data.

---

## 🗄️ Object Summary & Data Models

Below is the structure of the core data objects that drive the application's business logic. *(Note: While currently configured to run on an in-memory mock database for demonstration, these structures perfectly mirror the Mongoose Schemas designed for MongoDB).*

### 1. User Object
Handles authentication and data relationship mapping.
```json
{
  "_id": "String (Unique UUID/ObjectId)",
  "name": "String (User's full name)",
  "email": "String (Unique email address)",
  "password": "String (Hashed password in prod)",
  "createdAt": "Timestamp",
  "updatedAt": "Timestamp"
}
```

### 2. Transaction Object
The core unit of financial data.
```json
{
  "_id": "String (Unique UUID/ObjectId)",
  "user": "String (Reference to User._id)",
  "type": "Enum ['income', 'expense']",
  "amount": "Number (Float, > 0)",
  "category": "String (e.g., 'Food', 'Salary', 'Housing')",
  "date": "String (ISO Date String format YYYY-MM-DD)",
  "notes": "String (Optional description)",
  "createdAt": "Timestamp"
}
```

### 3. Budget Object
Tracks category-specific spending limits for a specific month.
```json
{
  "_id": "String (Unique UUID/ObjectId)",
  "user": "String (Reference to User._id)",
  "category": "String (Matches an Expense category)",
  "limit": "Number (The maximum amount allowed to be spent)",
  "month": "String (Format 'YYYY-MM')",
  "createdAt": "Timestamp"
}
```

---

## 🏗️ System Architecture

- **Frontend**: React.js (Vite), Tailwind CSS v4, Lucide React (Icons), Recharts (Data Visualization), Axios (HTTP Client).
- **Backend**: Node.js, Express.js.
- **Routing**: Follows strict RESTful API principles (`/api/auth`, `/api/transactions`, `/api/budgets`, `/api/dashboard`).
- **Production Build**: Designed so the Express backend serves the statically compiled React `dist` folder, allowing both environments to run on a single port for easy deployment on platforms like Render.

---

## 🚀 Local Setup & Deployment

1. **Install Dependencies**: 
   Run `npm install` in the root folder (using the master `package.json`).
2. **Build**: 
   Run `npm run build` to compile the frontend and install backend dependencies.
3. **Start**: 
   Run `npm start` to spin up the production Node server.
