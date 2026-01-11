# Admin Dashboard - Quick Reference Guide

## 🚀 Access URLs

| Module | URL | Features |
|--------|-----|----------|
| **Main Dashboard** | `/admin` | Overview, metrics, quick access links |
| **User Management** | `/admin/users` | View all users, manage KYC, account status |
| **Merchant Management** | `/admin/merchants` | View merchants, assign employees, manage ratings |
| **Employee Management** | `/admin/employee` | Create employees, assign permissions, track approvals |
| **Transaction History** | `/admin/transactions` | Monitor all transactions, manage disputes |
| **KYC Management** | `/admin/kyc` | Review submissions, approve/reject |
| **Reports & Analytics** | `/admin/reports` | Platform analytics, metrics, export options |

## 👥 Employee Management Features

### How to Create an Employee

1. Navigate to `/admin/employee`
2. Click **"+ Add Employee"** button
3. Fill in the form:
   - **Full Name** (required)
   - **Email Address** (required)
   - **Phone Number** (optional)
   - **Position** (dropdown: KYC Officer, Senior KYC Officer, KYC Manager)
   - **Department** (dropdown: KYC & Compliance, Operations, Support)
   - **Permissions** (checkboxes):
     - ✓ KYC Approval
     - ✓ User Verification
     - ✓ Merchant Verification
     - Dispute Resolution
     - Report Access
     - Process Refunds

4. Click **"Create Employee"**
5. System generates:
   - **Employee ID**: KYC-EMP-001 (auto-increment)
   - **Password**: Securely generated
   - Show alert with credentials to share securely

### Sample Employee Credentials
```
Employee: Rajesh Kumar
ID: KYC-EMP-001
Password: [Generated at creation]
Email: rajesh@cryptohut.com
Position: KYC Officer
Permissions: KYC Approval, User Verification, Merchant Verification
```

## 👤 User Management Features

### View All Users
- Navigate to `/admin/users`
- **Search by**: Name, Email, User ID
- **Filter by**: 
  - Account Status (All, Active, Suspended, Blocked)
  - KYC Status (All, Approved, Pending, Rejected)
- **Click "View"** for detailed user profile

### Update User Status

#### KYC Status Options
- ✅ **Approved** - User can trade
- ⏳ **Pending** - Awaiting verification
- ❌ **Rejected** - KYC not approved

#### Account Status Options
- ✅ **Active** - Account is operational
- ⚠️ **Suspended** - Temporary restriction
- 🚫 **Blocked** - Account locked

### User Information Displayed
```
- User ID: USR-001
- Name: Arjun Singh
- Email: arjun@example.com
- Phone: +91-9000000001
- INRT Balance: ₹50,000
- USDT Balance: $600
- Total Transactions: 45
- Total Volume: ₹5,00,000
- Join Date: 2024-01-15
- Last Login: 2024-12-01 14:30
```

## 🏪 Merchant Management Features

### View All Merchants
- Navigate to `/admin/merchants`
- **Search by**: Business Name, Email, Merchant ID
- **Filter by**:
  - Account Status (All, Active, Suspended, Blocked)
  - KYC Status (All, Approved, Pending, Rejected)
- **Click "View"** for detailed merchant profile

### Assign Employee to Merchant
1. Click "View" on merchant
2. Find **"Employee Permission"** section
3. Select from dropdown:
   - KYC-EMP-001 (Rajesh Kumar)
   - KYC-EMP-002 (Priya Sharma)
   - KYC-EMP-003 (Amit Patel)
   - Pending Assignment
4. Changes are saved automatically

### Merchant Statistics
```
- Merchant ID: MRCH-001
- Business Name: Raj Electronics
- Contact: +91-9876543220
- Transactions: 234
- Total Volume: ₹25,00,000
- Rating: ★ 4.8/5.0
- Commission Earned: ₹1,25,000
- Status: Active/Suspended/Blocked
- Assigned Officer: KYC-EMP-001
```

## 💱 Transaction Monitoring Features

### Transaction Types
1. **User → Merchant** - Customer purchases from merchant
2. **User → User** - P2P transfers between users
3. **Merchant Settlement** - Daily merchant fund settlement
4. **Refund** - Refund to customer from merchant

### Filter Transactions
- **Search**: Transaction ID, sender, receiver, description
- **Filter by Type**: All, User→Merchant, User→User, Settlement, Refund
- **Filter by Status**: All, Completed, Pending, Failed, Disputed
- **Filter by Currency**: All, INRT, USDT

### Transaction Status Management
- ✅ **Completed** - Transaction successful
- ⏳ **Pending** - Awaiting confirmation
- ❌ **Failed** - Transaction failed
- 🔄 **Disputed** - Customer raised dispute

### Transaction Details
```
Transaction ID: TXN-2024-12-001
From: USR-001 (Arjun Singh)
To: MRCH-001 (Raj Electronics)
Amount: ₹50,000 INRT
Fee: ₹500
Net Amount: ₹49,500
Status: Completed
Approved By: KYC-EMP-001
Date: 2024-12-01 15:30:45
Description: Electronics Purchase
```

## 📋 KYC Management Features

### Review KYC Submissions
- Navigate to `/admin/kyc`
- **Filter by Status**: All, Pending, Approved, Rejected
- **Click "Review"** to view submission details

### KYC Submission Types
- **User KYC** - Individual user verification
- **Merchant KYC** - Business verification

### Action Items
1. Review provided documents:
   - ID Proof
   - Address Proof
   - Selfie (for users)
   - Business License (for merchants)
   - Bank Details (for merchants)

2. Update Status:
   - ✅ **Approve** - Grant verified status
   - ⏳ **Pending** - Request more info
   - ❌ **Reject** - Deny verification

3. Assign Officer (if not assigned)
   - Select from KYC employees list

## 📊 Reports & Analytics

### Available Reports
1. **Platform Overview** - Overall platform health
2. **User Activity Report** - User statistics
3. **Merchant Performance** - Merchant metrics
4. **Transaction History** - All transactions
5. **KYC Statistics** - KYC submission status
6. **Revenue Report** - Platform revenue

### Key Metrics Displayed
- Total Platform Volume: $50.2M
- Daily Transactions: 1,234
- Active Users: 2,345
- Platform Revenue: $125.4K
- System Uptime: 99.9%
- Response Time: 145ms

### Export Options
- 📥 **PDF** - Professional report format
- 📊 **Excel** - Spreadsheet data
- 📋 **CSV** - Raw data export
- 📧 **Email** - Send report via email
- 🔄 **Schedule** - Recurring reports

## 🔐 User Roles & Permissions

### Admin Permissions
- ✅ Full access to all modules
- ✅ Create/manage employees
- ✅ Approve/reject KYC
- ✅ Manage user/merchant status
- ✅ View all transactions
- ✅ Generate reports

### Employee Permissions (KYC Officers)
Available permissions to assign:
- ✅ **KYC Approve** - Approve KYC submissions
- ✅ **User Verify** - Verify user documents
- ✅ **Merchant Verify** - Verify merchant info
- ✅ **Dispute Resolve** - Resolve transaction disputes
- ✅ **Report Access** - View reports
- ✅ **Refund Process** - Process refunds

## 📞 Common Tasks

### Task: Approve a New User
1. Go to `/admin/users`
2. Search for user by name
3. Find user with KYC Status "Pending"
4. Click "View"
5. In modal, find "KYC Status" dropdown
6. Select "Approved"
7. Status updates automatically

### Task: Suspend Suspicious Merchant
1. Go to `/admin/merchants`
2. Search for merchant
3. Click "View"
4. Find "Account Status" dropdown
5. Select "Suspended"
6. Merchant loses trading access

### Task: Review Transaction Dispute
1. Go to `/admin/transactions`
2. Filter by Status "Disputed"
3. Click "View" on disputed transaction
4. Review transaction details
5. Update Status to "Completed" or "Failed"
6. Update in transaction modal

### Task: Generate Monthly Report
1. Go to `/admin/reports`
2. Select "Platform Overview" report
3. Review metrics displayed
4. Click "Export as PDF"
5. Report downloads to device

## 🎨 Dashboard Colors & Icons

### Status Colors
- 🟢 **Green**: Active/Approved/Completed
- 🟡 **Yellow**: Pending/Inactive
- 🔴 **Red**: Blocked/Rejected/Failed
- 🟠 **Orange**: Disputed/Suspended

### Module Icons
- 📊 Dashboard
- 👥 Users
- 🏪 Merchants
- 👔 Employees
- 💱 Transactions
- 📋 KYC
- 📈 Reports

## ⚡ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `/admin` | Go to admin dashboard |
| `/admin/users` | View users |
| `/admin/merchants` | View merchants |
| `/admin/employee` | View employees |
| `Tab` | Navigate form fields |
| `Enter` | Submit form / Confirm action |
| `Esc` | Close modal |

## 🐛 Troubleshooting

### Issue: Cannot see admin dashboard
**Solution**: Ensure logged in as admin user (role: "admin" in auth store)

### Issue: Employee credentials not showing
**Solution**: Credentials are shown in alert dialog after creation. Check browser alert history.

### Issue: Changes not saving
**Solution**: Check browser console for errors. Ensure backend API is connected.

### Issue: Table data not loading
**Solution**: Verify API endpoints are configured correctly in `lib/api.ts`

## 📱 Mobile Access

The admin dashboard is fully responsive:
- **Sidebar collapses** on mobile (icon-only)
- **Tables scroll** horizontally
- **Modals are full-screen** on mobile
- **Buttons are touch-friendly** (min 44px height)

To collapse sidebar on mobile: Click sidebar toggle button (← or →)

## 🔗 Related Files

- Dashboard Layout: `src/app/admin/layout.tsx`
- Auth Store: `src/stores/authstore.ts`
- API Config: `src/lib/api.ts`
- Tailwind Config: `tailwind.config.js`

---

**Last Updated**: December 1, 2024
**Version**: 1.0
**Status**: Production Ready
