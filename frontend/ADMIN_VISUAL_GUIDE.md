# Admin Dashboard - Visual Structure & Flow

## 🏗️ Complete Folder Structure

```
src/app/admin/
├── layout.tsx                          # Main admin layout with sidebar
│   └── Features:
│       - Collapsible sidebar (7 modules)
│       - Top navigation bar
│       - Active route highlighting
│       - Responsive design
│
├── page.tsx (dashboard.tsx)            # Main dashboard - REDIRECT to /admin
│   
├── dashboard.tsx                       # Main dashboard content
│   ├── Overview Tab
│   │   ├── Platform Statistics
│   │   ├── Quick Actions
│   │   └── Key Metrics
│   ├── User Management Tab
│   ├── Merchant Management Tab
│   ├── Transactions Tab
│   ├── KYC Management Tab
│   ├── Employee Management Tab
│   └── Reports Tab
│
├── users/
│   └── page.tsx                        # User Management Module
│       ├── Search & Filters
│       │   ├── Search by: Name, Email, ID
│       │   ├── Filter by: Status, KYC Status
│       │   └── Export Data
│       ├── User List Table
│       │   ├── User ID, Name, Email
│       │   ├── KYC Status (Dropdown)
│       │   ├── Account Status (Dropdown)
│       │   ├── Balance (INRT/USDT)
│       │   └── Transaction Count
│       └── User Details Modal
│           ├── Personal Information
│           ├── Wallet Balance
│           ├── Activity Statistics
│           └── Status Management
│
├── merchants/
│   └── page.tsx                        # Merchant Management Module
│       ├── Search & Filters
│       │   ├── Search by: Name, Email, ID
│       │   ├── Filter by: Status, KYC Status
│       │   └── Export Data
│       ├── Merchant List Table
│       │   ├── Merchant ID, Business Name
│       │   ├── KYC Status (Dropdown)
│       │   ├── Rating (★ System)
│       │   ├── Transactions & Volume
│       │   └── Account Status
│       └── Merchant Details Modal
│           ├── Business Information
│           ├── Performance Metrics
│           ├── Employee Assignment
│           └── Status Management
│
├── employee/
│   └── page.tsx                        # Employee Management Module
│       ├── Statistics Dashboard
│       │   ├── Total Employees
│       │   ├── Active Count
│       │   ├── Total KYC Approvals
│       │   └── Avg Approvals/Employee
│       ├── Employee List Table
│       │   ├── Employee ID (KYC-EMP-001)
│       │   ├── Name & Email
│       │   ├── Position & Department
│       │   ├── KYC Approvals Count
│       │   ├── Join Date
│       │   ├── Status (Dropdown)
│       │   └── Actions
│       ├── Add Employee Modal
│       │   ├── Full Name (required)
│       │   ├── Email (required)
│       │   ├── Phone
│       │   ├── Position (Dropdown)
│       │   ├── Department (Dropdown)
│       │   ├── Permissions (Checkboxes)
│       │   │   ├── ☑ KYC Approval
│       │   │   ├── ☑ User Verification
│       │   │   ├── ☑ Merchant Verification
│       │   │   ├── ☐ Dispute Resolution
│       │   │   ├── ☐ Report Access
│       │   │   └── ☐ Process Refunds
│       │   └── Create Button
│       └── Permissions Legend
│           └── All available permissions explained
│
├── transactions/
│   └── page.tsx                        # Transaction Monitoring Module
│       ├── Statistics Dashboard
│       │   ├── Total Transactions
│       │   ├── Completed Count
│       │   ├── Total Volume
│       │   └── Total Fees Collected
│       ├── Advanced Filters
│       │   ├── Search by: TX ID, parties, description
│       │   ├── Filter by: Type, Status, Currency
│       │   └── Export Report
│       ├── Transaction List Table
│       │   ├── Transaction ID (TXN-2024-12-001)
│       │   ├── Type (User→Merchant, P2P, Settlement, Refund)
│       │   ├── From & To
│       │   ├── Amount & Currency
│       │   ├── Status (Dropdown)
│       │   ├── Timestamp
│       │   └── View Action
│       └── Transaction Details Modal
│           ├── Transaction Information
│           ├── Parties (From/To)
│           ├── Amount Details
│           │   ├── Amount
│           │   ├── Fee
│           │   └── Net Amount
│           ├── Status & Approval
│           └── Approved By (Employee)
│
├── kyc/
│   └── page.tsx                        # KYC Management Module
│       ├── Statistics Dashboard
│       │   ├── Total Submissions
│       │   ├── Pending Count
│       │   ├── Approved Count
│       │   └── Rejected Count
│       ├── Status Filter
│       │   ├── All, Pending, Approved, Rejected
│       │   └── Refresh
│       ├── Submission List Table
│       │   ├── Submission ID (KYC-USR-001)
│       │   ├── User/Merchant Name
│       │   ├── Type (User/Merchant)
│       │   ├── Status (Dropdown)
│       │   ├── Submitted Date
│       │   ├── Assigned To
│       │   └── Review Action
│       └── Submission Details Modal
│           ├── Submission Information
│           ├── Documents Provided
│           │   └── ✓ Document Name
│           ├── Status Management
│           └── Assigned Officer
│
├── reports/
│   └── page.tsx                        # Reports & Analytics Module
│       ├── Key Metrics Overview
│       │   ├── Total Platform Volume
│       │   ├── Daily Transactions
│       │   ├── Active Users
│       │   └── Platform Revenue
│       ├── Report Generator
│       │   ├── Platform Overview
│       │   ├── User Activity Report
│       │   ├── Merchant Performance
│       │   ├── Transaction History
│       │   ├── KYC Statistics
│       │   └── Revenue Report
│       ├── Platform Overview Report
│       │   ├── System Health Status
│       │   │   ├── System Uptime %
│       │   │   └── Response Time (ms)
│       │   ├── Monthly Performance
│       │   │   ├── New Users
│       │   │   ├── New Merchants
│       │   │   └── Total Transactions
│       ├── Export Options
│       │   ├── 📥 Export as PDF
│       │   ├── 📊 Export as Excel
│       │   ├── 📋 Export as CSV
│       │   ├── 📧 Email Report
│       │   └── 🔄 Schedule Report
│       └── Quick Statistics Summary
│           ├── Total Platform Users
│           ├── Active Merchants
│           ├── KYC Approved %
│           └── Avg Transaction Value
│
└── dashboard/
    ├── page.tsx                        # Dashboard subfolder (backup structure)
    └── layout.tsx                      # Layout subfolder (backup structure)

```

## 📊 Navigation Flow

```
User Access /admin
    ↓
Login Check (useAuthStore)
    ↓
Is Admin? ← NO → Redirect to /
    ↓ YES
Layout.tsx (Renders Sidebar + Content)
    ↓
┌─────────────────────────────────────────┐
│      ADMIN DASHBOARD (dashboard.tsx)    │
├─────────────────────────────────────────┤
│ 📊 | 👥  | 🏪  | 👔  | 💱  | 📋  | 📈  │
└─────────────────────────────────────────┘
     ↓      ↓      ↓      ↓      ↓      ↓
   Users Merchants Employees Transactions KYC Reports
```

## 🎨 UI Component Hierarchy

```
AdminLayout
├── Sidebar (Fixed Left)
│   ├── Logo/Brand
│   ├── Navigation Links (7 items)
│   ├── Active Route Highlight
│   └── Toggle Button
├── TopBar (Sticky Top)
│   ├── Title
│   ├── Admin Info
│   └── Logout Button
└── MainContent
    ├── Header Section
    │   ├── Title
    │   ├── Subtitle
    │   └── Primary Action Button
    ├── Statistics Cards (Grid)
    │   ├── Card 1 (Metric)
    │   ├── Card 2 (Metric)
    │   ├── Card 3 (Metric)
    │   └── Card 4 (Metric)
    ├── Filters Section
    │   ├── Search Input
    │   ├── Filter Dropdowns
    │   └── Action Buttons
    ├── Data Table
    │   ├── Header Row
    │   └── Data Rows (Hover Interactive)
    └── Modals (Overlay)
        ├── Details Modal
        ├── Add/Edit Modal
        └── Confirmation Modal
```

## 🔄 Data Flow Diagram

```
┌─────────────────────────────────────────────────────────┐
│                    ADMIN SYSTEM                         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Employee                  User                        │
│  Management ───────┐       Management              │
│    └─ Create       │       └─ View/Filter         │
│    └─ Permissions  │       └─ Update Status      │
│    └─ Track        │       └─ KYC Management     │
│                    │                              │
│  Merchant          │       Transaction            │
│  Management        │       Monitoring             │
│    └─ View         │         └─ Monitor All      │
│    └─ Assign       │         └─ Filter/Search   │
│    └─ Track        │         └─ Update Status   │
│                    │                              │
│  KYC               │       Reports               │
│  Management        │       Analytics             │
│    └─ Review       │         └─ Metrics         │
│    └─ Approve      │         └─ Export Data    │
│    └─ Track        │         └─ Analytics      │
│                    │                              │
│                    ↓                              │
│            ┌──────────────┐                       │
│            │   DATABASE   │                       │
│            │   (Backend)  │                       │
│            └──────────────┘                       │
│                    ↑                              │
│            API ENDPOINTS                         │
│     (To be implemented)                          │
│                                                  │
└─────────────────────────────────────────────────────────┘
```

## 📱 Responsive Design Breakpoints

```
DESKTOP (>1024px)          TABLET (768-1024px)       MOBILE (<768px)
┌─────────────────────┐   ┌────────────────────┐    ┌──────────────┐
│ [Sidebar] [Content] │   │ [S] [Content]      │    │ [≡] Content  │
├─────────────────────┤   ├────────────────────┤    ├──────────────┤
│ ☐ ☐ ☐ ☐ (4-column) │   │ ☐ ☐ (2-column)    │    │ ☐ (1-column) │
│ ☐ ☐ ☐ ☐           │   │ ☐ ☐              │    │ ☐            │
├─────────────────────┤   ├────────────────────┤    ├──────────────┤
│ Full Table          │   │ Table Scrolls      │    │ Table Scrolls│
│ All Columns         │   │ Mobile Optimized   │    │ X-axis       │
└─────────────────────┘   └────────────────────┘    └──────────────┘
```

## 🎯 Feature Mapping

```
ADMIN NEEDS                          SOLUTION PROVIDED
└─ Create Employees            →    Employee Management Module
   └─ Generate Credentials     →    Auto ID + Password generation
   └─ Assign Permissions       →    Checkbox-based permission system
   └─ Track Performance        →    KYC approvals counter

└─ View User Information       →    User Management Module
   └─ Search/Filter Users      →    Advanced search & filters
   └─ Manage KYC               →    Status dropdowns
   └─ Manage Accounts          →    Active/Suspend/Block options
   └─ View Wallets             →    INRT & USDT display

└─ Track Merchants             →    Merchant Management Module
   └─ Assign Officers          →    Employee assignment dropdown
   └─ Monitor Permissions      →    Permission tracking
   └─ Track Performance        →    Rating & volume display

└─ Monitor Transactions        →    Transaction Monitoring Module
   └─ Track All Activity       →    Comprehensive transaction log
   └─ Resolve Disputes         →    Status management
   └─ View All Parties         →    From/To display

└─ Review KYC                  →    KYC Management Module
   └─ View Submissions         →    Submission list
   └─ Approve/Reject           →    Status dropdowns
   └─ Track Documents          →    Document checklist

└─ Generate Reports            →    Reports & Analytics Module
   └─ View Metrics             →    Key performance indicators
   └─ Export Data              →    Multiple export formats
   └─ Schedule Reports         →    Email scheduling capability
```

## 🔌 Integration Points

```
FRONTEND (COMPLETE)     ↔    BACKEND (TODO)     ↔    DATABASE
┌─────────────────────┐     ┌──────────────┐      ┌──────────┐
│ Admin Dashboard     │     │ API Server   │      │ Database │
│ ┌─────────────────┐ │     │ ┌──────────┐ │      │ Tables:  │
│ │ React Components│ │     │ │Endpoints │ │      │ users    │
│ │ TypeScript      │ │     │ │Validation│ │      │ merchants│
│ │ Tailwind CSS    │ │ ←→  │ │Auth      │ │ ←→   │ employees│
│ │ State Mgmt      │ │     │ │Business  │ │      │ trans.   │
│ │ Mock Data       │ │     │ │Logic     │ │      │ kyc      │
│ └─────────────────┘ │     │ └──────────┘ │      │ reports  │
│ Status: READY       │     │ Status: TODO │      └──────────┘
└─────────────────────┘     └──────────────┘
```

## 📋 Feature Checklist

```
EMPLOYEE MANAGEMENT
✅ Create new employees
✅ Auto-generate Employee ID
✅ Auto-generate secure password
✅ Assign permissions (6 types)
✅ Manage employee status
✅ Track KYC approvals
✅ View employee details
✅ Update employee info
✅ Display employee list

USER MANAGEMENT
✅ View all users
✅ Search users
✅ Filter by status/KYC
✅ View user details
✅ Update KYC status
✅ Update account status
✅ Display wallet balances
✅ Show transaction history
✅ Export user data

MERCHANT MANAGEMENT
✅ View all merchants
✅ Search merchants
✅ Filter by status/KYC
✅ View merchant details
✅ Assign KYC officers
✅ Update merchant status
✅ Track commission
✅ Display ratings
✅ Export merchant data

TRANSACTION MONITORING
✅ Monitor transactions
✅ Advanced search
✅ Filter by type/status
✅ View transaction details
✅ Update transaction status
✅ Display fees
✅ Track approval chain
✅ Export transactions

KYC MANAGEMENT
✅ View KYC submissions
✅ Filter by status
✅ Review submissions
✅ Approve/reject
✅ View documents
✅ Assign officers
✅ Track history

REPORTS
✅ Platform overview
✅ Key metrics
✅ System health
✅ Monthly stats
✅ Export PDF
✅ Export Excel
✅ Export CSV
✅ Email reports
✅ Schedule reports
```

## 🚀 Deployment Checklist

```
BEFORE GOING LIVE
├─ ✅ Frontend Build Test
├─ ✅ TypeScript Compilation
├─ ✅ Component Testing
├─ ✅ Responsive Design Test
├─ ⏳ Backend API Setup
├─ ⏳ Database Schema
├─ ⏳ Authentication Integration
├─ ⏳ API Endpoint Implementation
├─ ⏳ Error Handling
├─ ⏳ Loading States
├─ ⏳ Success Notifications
├─ ⏳ Audit Logging
├─ ⏳ Security Review
├─ ⏳ Performance Testing
└─ ⏳ User Testing
```

---

**Status**: Frontend Complete & Ready for Backend Integration
**Version**: 1.0
**Last Updated**: December 1, 2024
