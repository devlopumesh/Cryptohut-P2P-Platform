# Admin Dashboard - Implementation Details & Data Flow

## 🔄 Complete Data Flow Architecture

### 1. Employee Management Flow

```
Admin Creates Employee
    ↓
Fill Form (Name, Email, Position, Permissions)
    ↓
System Generates:
  - Employee ID (KYC-EMP-001, incrementing)
  - Secure Password (random string)
    ↓
Employee Record Created:
  {
    id: "emp_001",
    employeeId: "KYC-EMP-001",
    name: "Rajesh Kumar",
    email: "rajesh@cryptohut.com",
    phone: "+91-9876543210",
    position: "KYC Officer",
    department: "KYC & Compliance",
    status: "active",
    kycApprovals: 0,
    joinDate: "2024-12-01",
    permissions: ["kyc_approve", "user_verify", "merchant_verify"]
  }
    ↓
Alert Shows: Employee ID & Password
    ↓
Admin Shares Credentials Securely
    ↓
Employee Can Now Login
```

### 2. User Management Flow

```
Admin Views Users (/admin/users)
    ↓
Optional: Search by name/email/ID
Optional: Filter by status/KYC status
    ↓
Display User List with:
  - User ID, Name, Email
  - KYC Status (Approved/Pending/Rejected)
  - Account Status (Active/Suspended/Blocked)
  - INRT & USDT Balances
  - Transaction Count & Volume
    ↓
Admin Clicks "View" on User
    ↓
Modal Opens with:
  - Full User Details
  - Wallet Information
  - Activity Statistics
  - KYC & Account Status Dropdowns
    ↓
Admin Updates Status
    ↓
Data Saved Locally (ready for API integration)
    ↓
User Status Changes Reflected
```

### 3. Merchant Permission Assignment

```
Admin Views Merchants (/admin/merchants)
    ↓
Optional: Search/Filter merchants
    ↓
Display Merchant List with:
  - Merchant ID, Business Name
  - Rating (★ system)
  - Transaction Count & Volume
  - Commission Earned
  - KYC Status
  - Assigned Officer
    ↓
Admin Clicks "View" on Merchant
    ↓
Modal Shows:
  - Business Details
  - Performance Metrics
  - Employee Permission Dropdown
    ↓
Admin Selects KYC Officer
  (KYC-EMP-001, KYC-EMP-002, etc.)
    ↓
Permission Assigned
    ↓
Officer Now Has Authority to:
  - Review Merchant KYC
  - Approve Transactions
  - Resolve Disputes
```

### 4. Transaction Tracking Flow

```
User/Merchant Initiates Transaction
    ↓
System Creates Record:
  {
    transactionId: "TXN-2024-12-001",
    type: "user-to-merchant" | "user-to-user" | "settlement" | "refund",
    fromUser: "USR-001 (Arjun Singh)",
    toUser: "MRCH-001 (Raj Electronics)",
    amount: 50000,
    currency: "INRT",
    fee: 500,
    timestamp: "2024-12-01 15:30:45",
    status: "completed",
    approvedBy: "KYC-EMP-001"
  }
    ↓
Admin Views Transaction (/admin/transactions)
    ↓
Optional: Search/Filter by:
  - Transaction ID
  - From/To parties
  - Type
  - Status
  - Currency
    ↓
Display Transaction List
    ↓
Admin Can:
  - View Details
  - Update Status (if needed)
  - See Fee Breakdown
  - View Approval Chain
    ↓
Generate Reports (Export/Email)
```

### 5. KYC Submission Review Flow

```
User/Merchant Submits KYC
    ↓
System Records Submission:
  {
    submissionId: "KYC-USR-001",
    userId: "USR-003",
    kycType: "user",
    documents: ["ID Proof", "Address Proof", "Selfie"],
    status: "pending",
    submittedDate: "2024-11-28",
    assignedTo: "Unassigned"
  }
    ↓
Admin Reviews (/admin/kyc)
    ↓
Optional: Filter by status (Pending/Approved/Rejected)
    ↓
Display Submission List
    ↓
Admin Clicks "Review"
    ↓
Modal Shows:
  - Submission Details
  - Documents Provided
  - Status Dropdown
    ↓
Admin Updates Status
  ✅ Approve - User can trade
  ⏳ Pending - Request more info
  ❌ Reject - Deny verification
    ↓
Status Updated + Approval Notification Sent
```

## 📊 Data Structures

### Employee Object
```typescript
interface Employee {
  id: string;                    // Internal ID
  employeeId: string;            // KYC-EMP-001
  name: string;
  email: string;
  phone: string;
  position: string;              // KYC Officer, Senior, Manager
  department: string;            // KYC & Compliance, Operations, etc.
  status: "active" | "inactive" | "suspended";
  kycApprovals: number;          // Count of approvals made
  joinDate: string;              // YYYY-MM-DD
  permissions: string[];         // Array of permission strings
}
```

### User Object
```typescript
interface UserInfo {
  id: string;
  userId: string;                // USR-001
  name: string;
  email: string;
  phone: string;
  role: string;                  // "User"
  kycStatus: "pending" | "approved" | "rejected";
  inrtBalance: number;
  usdtBalance: number;
  joinDate: string;
  lastLogin: string;
  status: "active" | "suspended" | "blocked";
  totalTransactions: number;
  totalVolume: number;           // In INR
}
```

### Merchant Object
```typescript
interface MerchantInfo {
  id: string;
  merchantId: string;            // MRCH-001
  name: string;
  email: string;
  phone: string;
  businessName: string;
  kycStatus: "pending" | "approved" | "rejected";
  rating: number;                // 0-5 star rating
  totalTransactions: number;
  totalVolume: number;
  status: "active" | "suspended" | "blocked";
  joinDate: string;
  lastActivity: string;
  commissionEarned: number;
  employeePermission: string;    // KYC-EMP-001 or "Pending"
}
```

### Transaction Object
```typescript
interface Transaction {
  id: string;
  transactionId: string;         // TXN-2024-12-001
  type: "user-to-merchant" | "user-to-user" | "merchant-settlement" | "refund";
  fromUser: string;              // Display format: "USR-001 (Name)"
  toUser: string;
  amount: number;                // In specified currency
  currency: "INRT" | "USDT";
  status: "completed" | "pending" | "failed" | "disputed";
  timestamp: string;             // YYYY-MM-DD HH:MM:SS
  description: string;
  fee: number;
  approvedBy?: string;           // KYC-EMP-001 or "System"
  userRole?: string;             // "User" or "Merchant"
  merchantRole?: string;
}
```

### KYC Submission Object
```typescript
interface KYCSubmission {
  id: string;
  submissionId: string;          // KYC-USR-001 or KYC-MRCH-001
  userName: string;
  userId: string;                // USR-001 or MRCH-001
  kycType: "user" | "merchant";
  status: "pending" | "approved" | "rejected";
  submittedDate: string;
  documents: string[];           // Array of document names
  assignedTo: string;            // KYC-EMP-001 or "Unassigned"
  reviewNotes: string;
}
```

## 🔌 API Integration Points

### Required Endpoints

#### 1. Employee Management
```
GET  /api/admin/employees
  - Returns: Employee[]
  
POST /api/admin/employees
  - Request: { name, email, phone, position, department, permissions }
  - Returns: { employeeId, password, ...employeeData }
  
PUT  /api/admin/employees/:id
  - Request: { status, permissions, ...updates }
  - Returns: Employee
  
GET  /api/admin/employees/:id
  - Returns: Employee
  
DELETE /api/admin/employees/:id
  - Returns: { success: true }
```

#### 2. User Management
```
GET  /api/admin/users
  - Query: { search?, status?, kycStatus? }
  - Returns: UserInfo[]
  
GET  /api/admin/users/:id
  - Returns: UserInfo (detailed)
  
PUT  /api/admin/users/:id
  - Request: { status?, kycStatus?, ...updates }
  - Returns: UserInfo
  
PUT  /api/admin/users/:id/suspend
  - Returns: { success: true }
  
PUT  /api/admin/users/:id/block
  - Returns: { success: true }
```

#### 3. Merchant Management
```
GET  /api/admin/merchants
  - Query: { search?, status?, kycStatus? }
  - Returns: MerchantInfo[]
  
GET  /api/admin/merchants/:id
  - Returns: MerchantInfo (detailed)
  
PUT  /api/admin/merchants/:id
  - Request: { status?, kycStatus?, employeePermission?, ...updates }
  - Returns: MerchantInfo
  
PUT  /api/admin/merchants/:id/assign-officer
  - Request: { employeeId }
  - Returns: { success: true }
```

#### 4. Transaction Management
```
GET  /api/admin/transactions
  - Query: { search?, type?, status?, currency?, dateFrom?, dateTo? }
  - Returns: Transaction[]
  
GET  /api/admin/transactions/:id
  - Returns: Transaction (detailed)
  
PUT  /api/admin/transactions/:id/status
  - Request: { status }
  - Returns: Transaction
  
POST /api/admin/transactions/export
  - Query: { format: 'pdf' | 'excel' | 'csv' }
  - Returns: File blob
```

#### 5. KYC Management
```
GET  /api/admin/kyc
  - Query: { status?, type? }
  - Returns: KYCSubmission[]
  
GET  /api/admin/kyc/:id
  - Returns: KYCSubmission (detailed)
  
PUT  /api/admin/kyc/:id
  - Request: { status, assignedTo?, reviewNotes? }
  - Returns: KYCSubmission
  
PUT  /api/admin/kyc/:id/approve
  - Returns: { success: true }
  
PUT  /api/admin/kyc/:id/reject
  - Request: { reason }
  - Returns: { success: true }
```

#### 6. Reports & Analytics
```
GET  /api/admin/reports/overview
  - Returns: { totalVolume, totalUsers, activeUsers, revenue, ...metrics }
  
GET  /api/admin/reports/users
  - Returns: { totalUsers, activeUsers, newUsers, kycStats, ...data }
  
GET  /api/admin/reports/merchants
  - Returns: { totalMerchants, activeMerchants, rating, ...data }
  
GET  /api/admin/reports/transactions
  - Returns: { totalTransactions, completedCount, totalFees, ...data }
  
POST /api/admin/reports/export
  - Request: { reportType, format: 'pdf' | 'excel' | 'csv' }
  - Returns: File blob
  
POST /api/admin/reports/schedule
  - Request: { reportType, format, frequency, recipients }
  - Returns: { success: true, scheduleId }
```

## 🔐 Authentication & Authorization

### Current Implementation
- Mock authentication in `useAuthStore`
- User role checked in all pages (admin only)
- Redirect to "/" if not admin

### Integration Steps
1. Connect `useAuthStore` to actual backend authentication
2. Store JWT token in localStorage or cookies
3. Include token in all API requests
4. Implement token refresh mechanism
5. Add role-based middleware validation

### Example Protected Route
```typescript
if (!user || user.role !== "admin") {
  return <Unauthorized />;
}
```

## 📈 Performance Considerations

### Optimization Opportunities
1. **Pagination** - Implement for large datasets
2. **Lazy Loading** - Load data as needed
3. **Caching** - Cache frequently accessed data
4. **Virtual Scrolling** - For large tables
5. **Debouncing** - Search and filter inputs
6. **Memoization** - Prevent unnecessary re-renders

### Current Implementation
- In-memory state management
- Real-time updates (no network delay)
- Mock data for testing

### Future Improvements
- Backend pagination
- Websocket for real-time updates
- Redis caching
- GraphQL queries for specific fields
- Batch operations

## 🔗 Integration Checklist

- [ ] Connect authentication to backend
- [ ] Implement all API endpoints
- [ ] Add request/response logging
- [ ] Implement error handling
- [ ] Add loading states
- [ ] Add success notifications
- [ ] Implement pagination
- [ ] Add export functionality
- [ ] Set up WebSocket for real-time updates
- [ ] Add audit logging
- [ ] Implement rate limiting
- [ ] Add analytics tracking

## 🧪 Testing Guidelines

### Unit Tests Needed
- Employee permission assignment
- User status transitions
- Transaction status updates
- KYC submission handling

### Integration Tests Needed
- Complete employee creation flow
- User approval process
- Merchant permission assignment
- Transaction approval workflow

### E2E Tests Needed
- Full admin dashboard navigation
- Complete employee management flow
- User management operations
- Merchant operations
- Transaction monitoring
- KYC review process

## 📚 Additional Resources

### Related Files
- Auth Store: `src/stores/authstore.ts`
- API Configuration: `src/lib/api.ts`
- Firebase Config: `src/lib/firebase.ts`
- Tailwind Config: `tailwind.config.js`

### Documentation
- Next.js: https://nextjs.org/docs
- React: https://react.dev
- TypeScript: https://www.typescriptlang.org
- Tailwind CSS: https://tailwindcss.com

---

**Last Updated**: December 1, 2024
**Version**: 1.0
**Status**: Ready for Backend Integration
