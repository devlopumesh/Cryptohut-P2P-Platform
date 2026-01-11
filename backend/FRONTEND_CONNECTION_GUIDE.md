# Crypto Hut Platform - Backend Setup & Frontend Connection Guide

## Backend Overview

This is a comprehensive backend for a cryptocurrency trading platform with user, merchant, and admin functionalities built with **Node.js**, **Express**, **TypeORM**, and **PostgreSQL**.

## 📋 Features

### User Features
- **Authentication**: Login/Register with JWT tokens
- **Dashboard**: View balance, transactions, activity
- **Liquidity**: Buy INRT tokens and USDT from merchants
- **Marketplace**: Purchase USDT via INRT (0.1% fee)
- **Trades**: View trading history and analytics
- **Wallet**: Dual wallets (INRT & USDT)
  - Withdraw USDT with $1 platform fee
- **Escrow**: 20-minute escrow system for secure transactions
  - Upload transaction proof
  - Confirm merchant delivery

### Merchant Features
- **Authentication**: Separate login/register
- **Dashboard**: View offers and order statistics
- **Liquidity Listings**: Create and manage INRT offers
- **Marketplace Listings**: List USDT offerings
- **Escrow Management**: 
  - Review user proofs
  - Confirm/reject orders
  - Track 20-minute timer
- **Order History**: All completed/pending transactions
- **Wallet**: Track INRT received

### Admin Features
- **Dashboard**: Real-time platform analytics
- **User Management**: View all users and activities
- **Merchant Management**: Approve/reject merchants
- **Fee Monitoring**: Track 0.1% marketplace fee + $1 withdrawal fee
- **Employee Management**: Register KYC approval employees
- **Reports**: Complete transaction logs and audit trail
- **Platform Control**: Full system authority

## 🚀 Prerequisites

- **Node.js** v14+ 
- **npm** or **yarn**
- **PostgreSQL** v12+ (installed and running)

## 📦 Installation

### 1. Install Dependencies

```bash
cd crypto-platform-backend
npm install
```

### 2. Configure PostgreSQL

**Create a database:**
```sql
CREATE DATABASE crypto_platform;
```

**Update `.env` file:**
```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_NAME=crypto_platform
JWT_SECRET=your_jwt_secret_key
```

### 3. Start the Backend Server

```bash
npm start
```

Server runs on: **http://localhost:5000**

Health check: **http://localhost:5000/api/health**

## 🔌 API Base URL

```
http://localhost:5000/api
```

## 📡 Frontend Connection

### CORS Configuration

The backend is already configured to accept frontend requests from:
- `http://localhost:3000`
- `http://localhost:3001`
- `http://localhost:3002`
- `http://127.0.0.1:3000`

To add more URLs, edit `src/main.ts` in the `corsOptions` array.

### Frontend Setup Example (React)

```javascript
// Create API client
const API_BASE = 'http://localhost:5000/api';

// Login Example
async function loginUser(email, password) {
  const response = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
    credentials: 'include'
  });
  
  const data = await response.json();
  const { token } = data;
  
  // Store token
  localStorage.setItem('authToken', token);
  return data;
}

// Authenticated Request Example
async function getDashboard() {
  const token = localStorage.getItem('authToken');
  
  const response = await fetch(`${API_BASE}/user/dashboard`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    credentials: 'include'
  });
  
  return response.json();
}
```

## 📚 API Endpoints

### Authentication
```
POST   /api/auth/register        - Register new user/merchant
POST   /api/auth/login           - Login user/merchant
POST   /api/auth/logout          - Logout
GET    /api/auth/profile         - Get current user profile
```

### User
```
GET    /api/user/dashboard       - Get user dashboard
GET    /api/user/profile         - Get user profile
PUT    /api/user/profile         - Update user profile
GET    /api/user/transactions    - Get user transactions
```

### Wallet
```
GET    /api/wallet/balances      - Get INRT & USDT balances
POST   /api/wallet/withdraw      - Withdraw USDT ($1 fee)
GET    /api/wallet/history       - Get wallet transaction history
```

### Liquidity
```
GET    /api/liquidity/offers     - Get all liquidity offers
POST   /api/liquidity/create     - Create new offer (merchant)
GET    /api/liquidity/:id        - Get offer details
POST   /api/liquidity/buy        - Purchase liquidity
```

### Marketplace
```
GET    /api/marketplace/listings - Get marketplace listings
POST   /api/marketplace/create   - Create marketplace listing (merchant)
POST   /api/marketplace/purchase - Buy from marketplace (0.1% fee)
```

### Escrow
```
POST   /api/escrow/create        - Create escrow transaction
POST   /api/escrow/upload-proof  - Upload transaction proof
POST   /api/escrow/confirm       - Confirm completion
GET    /api/escrow/:id           - Get escrow status
```

### Merchant
```
GET    /api/merchant/offers      - Get merchant's offers
GET    /api/merchant/orders      - Get merchant's orders
GET    /api/merchant/dashboard   - Get merchant dashboard
```

### Transactions
```
GET    /api/transaction/history  - Get transaction history
GET    /api/transaction/:id      - Get transaction details
```

### Admin
```
GET    /api/admin/dashboard      - Admin dashboard
GET    /api/admin/users          - Get all users
GET    /api/admin/merchants      - Get all merchants
GET    /api/admin/transactions   - Get all transactions
GET    /api/admin/fees           - Get fee statistics
POST   /api/admin/employees      - Register KYC employee
GET    /api/admin/employees      - Get all employees
```

### Health Check
```
GET    /api/health               - Server status
```

## 🔐 Authentication Flow

1. **Register/Login** → Receive JWT token
2. **Store token** in localStorage or sessionStorage
3. **Include token** in Authorization header: `Bearer <token>`
4. **Token expires** after 24 hours (configurable)
5. **Refresh login** to get new token

## 💰 Platform Fees

- **Marketplace Purchase**: 0.1% of USDT amount
- **USDT Withdrawal**: $1 flat fee
- **Liquidity Transaction**: 0.1% of amount

## ⏱️ Escrow System

- **Timer**: 20 minutes to complete transaction
- **Flow**:
  1. User initiates and blocks offer
  2. User uploads payment proof
  3. Merchant verifies proof
  4. Merchant sends INRT/USDT
  5. Transaction confirmed

## 🗄️ Database Schema

### Core Tables
- **users** - User profiles and credentials
- **merchants** - Merchant information
- **wallets** - User INRT/USDT balances
- **transactions** - All platform transactions
- **escrows** - Escrow transaction records
- **tokens** - Token information (INRT, USDT)
- **fees** - Fee records
- **employees** - KYC approval employees

## 🐛 Troubleshooting

### Database Connection Error
```
✗ Database connection failed
```
**Solution**: 
- Ensure PostgreSQL is running
- Check credentials in `.env`
- Create `crypto_platform` database

### Port Already in Use
```
EADDRINUSE: address already in use :::5000
```
**Solution**: Change PORT in `.env` to another port (e.g., 5001)

### CORS Error
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution**: Add frontend URL to `corsOptions` in `src/main.ts`

## 📝 Environment Variables

```env
# Server
PORT=5000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_NAME=crypto_platform

# JWT
JWT_SECRET=your_secret_key
JWT_EXPIRY=24h

# Fees
ESCROW_FEE=0.001
WITHDRAWAL_FEE=1
LIQUIDITY_FEE=0.001

# Tokens
INRT_RATE=1
ESCROW_TIMEOUT_MINUTES=20
```

## 🚢 Deployment

### Build for Production
```bash
npm run build
```

### Run Production Build
```bash
npm start
```

### Environment for Production
```env
NODE_ENV=production
DB_HOST=your_prod_db_host
DB_PASSWORD=your_prod_password
JWT_SECRET=your_prod_secret_key
```

## 📞 Support

For issues or questions about the backend connection, check:
1. Backend logs in terminal
2. Browser console for frontend errors
3. Network tab in DevTools for API calls
4. Database logs for SQL errors

---

**Backend Ready for Frontend Integration!** ✓
