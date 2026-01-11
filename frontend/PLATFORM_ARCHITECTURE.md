# Crypto Hut - Complete Platform Architecture

## System Overview

### Three Main User Roles
1. **USER** - Regular traders buying/selling USDT
2. **MERCHANT** - Verified sellers offering USDT and liquidity
3. **ADMIN** - Platform administrators with full authority

---

## USER DASHBOARD (`/user/dashboard`)

### Wallet System
- **INRT Wallet**: 1 INRT = ₹1 INR
  - Buy INRT from liquidity section
  - Use to purchase USDT from merchants
  - Withdraw to external wallet
  
- **USDT Wallet**: US Dollar Token
  - Receive from marketplace purchases (with 0.1% fee deducted)
  - Withdraw to cold wallet with $1 platform fee

### Main Features
1. **Liquidity Section** (`/user/liquidity`)
   - Browse liquidity pools
   - Stake INRT to earn rewards (12.5% - 18.5% APY)
   - Different pools: USDT, INRT, Multi-Asset, ETH-USDT, BTC-USDT, INRT-USDT
   - View daily rewards and APY

2. **Marketplace Section** (`/user/marketplace`)
   - Browse verified merchants
   - See merchant ratings and trade history
   - Compare USDT prices from different merchants
   - Block offers and initiate trades

3. **Trades Section** (`/user/trades`)
   - View transaction history
   - Track buy/sell activity
   - Monitor trading statistics
   - See trade confirmations

### Escrow System (20 Minutes)
- **Step 1**: User blocks merchant offer
- **Step 2**: User sends INRT via bank/UPI to merchant
- **Step 3**: User uploads transaction screenshot as proof
- **Step 4**: Merchant verifies and confirms
- **Step 5**: Platform transfers USDT to user wallet (0.1% fee deducted)
- **Step 6**: Transaction completes

---

## MERCHANT DASHBOARD (`/merchant/dashboard`)

### Wallet System
- **INRT Available**: 1 INRT = ₹1 INR
  - Receive from users making purchases
  - Create offers at custom prices
  - Withdraw to personal account

- **USDT Received**: 
  - Accumulates from completed transactions
  - Withdraw to external wallet

### Key Features
1. **Liquidity Offers** (`/merchant/liquidity`)
   - Create INRT selling offers
   - Set min/max transaction amounts
   - Set payment methods (UPI, Bank Transfer)
   - View active offers and history

2. **Marketplace Offers** (`/merchant/marketplace`)
   - List USDT for sale
   - Set competitive prices
   - Specify payment methods accepted
   - Manage active listings

3. **Escrow Queue** (`/merchant/escrow`)
   - View blocked offers waiting for payment proof
   - Review transaction screenshots
   - Confirm completed payments
   - Send USDT to buyer wallets

### Merchant Benefits
- **Verified Badge** - Build trust with users
- **Rating System** - Based on successful trades
- **Response Time** - Tracked and displayed
- **Transaction History** - All trades recorded

---

## ADMIN DASHBOARD (`/admin/dashboard`)

### Platform Overview
- **Total Users**: Real-time count
- **Active Merchants**: Verified sellers
- **Daily Transactions**: Volume tracking
- **Platform Fees**: Revenue collected

### Admin Capabilities

1. **User Management** (`/admin/users`)
   - View all users
   - Monitor KYC status
   - Suspend/ban accounts
   - Track user activity
   - Manage disputes

2. **Merchant Management** (`/admin/merchants`)
   - Verify new merchants
   - Review merchant ratings
   - Suspend/ban merchants for violations
   - Monitor merchant compliance
   - Track merchant performance

3. **Transaction Monitoring** (`/admin/transactions`)
   - View all platform transactions
   - Monitor trading volumes
   - Track platform fees collected
   - Resolve disputes
   - View transaction details

4. **KYC Management** (`/admin/kyc`)
   - Review KYC submissions
   - Approve/reject applications
   - Manage verification status
   - Assign to KYC employees

5. **Employee Management** (`/admin/employees`)
   - **Register KYC Approver Employees**
     - Add employee name, email, password
     - Assign unique employee ID (kyc_emp_001, etc.)
     - Set as KYC approval role
   - **Manage Active Employees**
     - View all registered employees
     - Track KYC approvals per employee
     - Activate/deactivate employees
     - Edit employee details
   - **Monitoring**
     - Total approvals processed
     - Performance metrics
     - Employee status tracking

6. **Reports** (`/admin/reports`)
   - Generate platform analytics
   - Export transaction data
   - View performance metrics
   - Revenue reports
   - User growth tracking

---

## Fee Structure

### User Transaction Fees
- **Marketplace Purchase**: 0.1% fee on USDT received
  - Example: Buy ₹50,000 worth of USDT, get 599 USDT (not 600)
  
- **USDT Withdrawal**: $1 flat fee
  - Withdraw to cold/external wallet

### Merchant Fees
- **No listing fees**
- Earn full INRT amount from users
- USDT received kept in full

### Platform Revenue
- 0.1% on all USDT marketplace transactions
- $1 per USDT withdrawal
- All fees tracked in admin reports

---

## Authentication & Routing

### Login Page (`/login`)
- Role selection: User / Merchant / Admin
- Demo credentials provided
- Redirects to appropriate dashboard

### Demo Credentials
```
User:     user@example.com / demo123
Merchant: merchant@example.com / demo123
Admin:    admin@example.com / demo123
```

### Routing Structure
```
/login                          - Role-based login
/user/dashboard                 - User main dashboard
  /user/liquidity              - Liquidity pools
  /user/marketplace            - Merchant listings
  /user/trades                 - Trade history
  /user/profile                - Profile settings

/merchant/dashboard             - Merchant main dashboard
  /merchant/liquidity          - Create INRT offers
  /merchant/marketplace        - List USDT offers
  /merchant/escrow             - Escrow transactions
  /merchant/profile            - Profile settings

/admin/dashboard                - Admin control panel
  /admin/users                 - User management
  /admin/merchants             - Merchant management
  /admin/transactions          - Transaction monitoring
  /admin/kyc                   - KYC management
  /admin/employees             - Employee registration & management
  /admin/reports               - Platform reports
```

---

## Database Schema (Recommended)

### Users Table
```
- id (PK)
- email
- password_hash
- name
- role (user/merchant/admin)
- inrt_balance
- usdt_balance
- kyc_status
- created_at
```

### Merchants Table
```
- id (PK)
- user_id (FK)
- rating
- total_trades
- verified_at
- status (active/suspended)
```

### Liquidity Pools Table
```
- id (PK)
- merchant_id (FK)
- pool_type (INRT/ETH/BTC, etc.)
- apy
- min_amount
- max_amount
- tvl
- created_at
```

### Transactions Table
```
- id (PK)
- buyer_id (FK)
- seller_id (FK)
- inrt_amount
- usdt_amount
- fee (0.1%)
- status (pending/blocked/completed/cancelled)
- created_at
- completed_at
```

### Escrow Table
```
- id (PK)
- transaction_id (FK)
- started_at
- expires_at (started_at + 20 minutes)
- payment_proof_url
- merchant_confirmed
- status
```

### KYC Employees Table
```
- id (PK)
- employee_id (unique: kyc_emp_001, etc.)
- name
- email
- status (active/inactive)
- approvals_count
- joined_at
```

---

## Security Considerations

1. **Escrow System**: 20-minute lock prevents fraud
2. **KYC Verification**: Multiple levels of approval
3. **Role-Based Access**: Each role has restricted permissions
4. **Transaction Tracking**: All fees and transactions logged
5. **Employee Verification**: KYC employees tracked and monitored
6. **Dispute Resolution**: Admin can review all transactions

---

## Implementation Checklist

- [x] Auth Store with roles
- [x] User Dashboard
- [x] Merchant Dashboard
- [x] Admin Dashboard
- [x] Employee Management
- [x] Escrow System
- [ ] API Integration (backend needed)
- [ ] Payment Gateway Integration
- [ ] KYC Document Storage
- [ ] Email Notifications
- [ ] Transaction History Database
- [ ] Real-time Fee Calculations
- [ ] Admin Reports Generation
- [ ] Employee Performance Tracking
- [ ] User Support System

---

## Next Steps

1. **Backend Development**
   - Create API endpoints for all operations
   - Database schema implementation
   - Payment gateway integration

2. **Frontend Refinements**
   - Connect to API endpoints
   - Add real-time updates
   - Implement notifications

3. **KYC Integration**
   - Document verification system
   - Employee assignment workflow
   - Approval tracking

4. **Testing**
   - Unit tests for all features
   - Integration tests
   - Security testing

5. **Deployment**
   - Production environment setup
   - SSL certificates
   - Database backups
   - Monitoring and logging
