# 📊 Real-Time Sales Analytics Dashboard

A comprehensive real-time sales dashboard built with React, Node.js, Express, MongoDB, and Socket.IO. Features include live sales tracking, order management, PDF invoice generation, and interactive analytics.

![Dashboard Preview](https://via.placeholder.com/800x400?text=Dashboard+Screenshot)

## ✨ Features

- 🔐 **User Authentication** - Secure login/registration with JWT
- 📊 **Real-Time Analytics** - Live updates using Socket.IO
- 🧾 **PDF Generation** - Generate and download invoices
- 📈 **Interactive Charts** - Visual data representation
- 🎨 **Dark/Light Mode** - Theme customization
- 📱 **Responsive Design** - Works on all devices
- 🔍 **Advanced Filtering** - Filter orders by status, date, products
- 👥 **User Management** - Admin panel for user control
- 🛒 **Order Management** - Create, update, and track orders

## 🛠️ Technologies Used

### Frontend
- React 18
- React Router v6
- Axios
- Socket.IO Client
- Recharts
- React Icons
- React Toastify
- jsPDF / React-PDF

### Backend
- Node.js
- Express.js
- MongoDB & Mongoose
- Socket.IO
- JWT (JSON Web Tokens)
- Bcrypt.js
- PDFKit / jsPDF

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas account)
- npm or yarn package manager
- Git

## 🚀 Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/your-username/realtime-sales-dashboard.git
cd realtime-sales-dashboard
```

### 2. Backend Setup
```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env file with your configuration:
PORT=5000
MONGODB_URI=mongodb://localhost:27017/sales_dashboard
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

### 3. Frontend Setup
```bash
# Navigate to frontend folder (from project root)
cd frontend

# Install dependencies
npm install

# Create .env file (if needed)
REACT_APP_API_URL=http://localhost:5000
REACT_APP_SOCKET_URL=http://localhost:5000
```

### 4. Database Setup
```bash
# Start MongoDB (if using local MongoDB)
mongod

# Seed the database with sample data (from backend folder)
cd backend
npm run seed
```

### 5. Run the Application

**Option 1: Run Backend and Frontend Separately**
```bash
# Terminal 1 - Start Backend
cd backend
npm run dev

# Terminal 2 - Start Frontend
cd frontend
npm start
```

**Option 2: Run Both Concurrently (if configured)**
```bash
# From project root
npm run dev
```

### 6. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Documentation**: http://localhost:5000/api-docs (if configured)

## 👤 Default Login Credentials

After seeding the database, use these credentials:

**Admin Account:**
- Email: admin@example.com
- Password: admin123

**User Account:**
- Email: user@example.com
- Password: user123

## 📁 Project Structure