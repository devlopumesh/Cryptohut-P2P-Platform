"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuthStore } from "@/stores/authstore";

interface Employee {
  id: string;
  employeeId: string;
  name: string;
  email: string;
  phone: string;
  position: string;
  department: string;
  status: "active" | "inactive" | "suspended";
  kycApprovals: number;
  joinDate: string;
  permissions: string[];
}

export default function EmployeesPage() {
  const { user } = useAuthStore();
  const [employees, setEmployees] = useState<Employee[]>([
    {
      id: "emp_001",
      employeeId: "KYC-EMP-001",
      name: "Rajesh Kumar",
      email: "rajesh@cryptohut.com",
      phone: "+91-9876543210",
      position: "KYC Officer",
      department: "KYC & Compliance",
      status: "active",
      kycApprovals: 145,
      joinDate: "2024-06-15",
      permissions: ["kyc_approve", "user_verify", "merchant_verify"],
    },
    {
      id: "emp_002",
      employeeId: "KYC-EMP-002",
      name: "Priya Sharma",
      email: "priya@cryptohut.com",
      phone: "+91-9876543211",
      position: "Senior KYC Officer",
      department: "KYC & Compliance",
      status: "active",
      kycApprovals: 287,
      joinDate: "2024-01-10",
      permissions: ["kyc_approve", "user_verify", "merchant_verify", "dispute_resolve"],
    },
    {
      id: "emp_003",
      employeeId: "KYC-EMP-003",
      name: "Amit Patel",
      email: "amit@cryptohut.com",
      phone: "+91-9876543212",
      position: "KYC Officer",
      department: "KYC & Compliance",
      status: "inactive",
      kycApprovals: 89,
      joinDate: "2024-03-20",
      permissions: ["kyc_approve", "user_verify"],
    },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newEmployee, setNewEmployee] = useState({
    name: "",
    email: "",
    phone: "",
    position: "KYC Officer",
    department: "KYC & Compliance",
  });

  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([
    "kyc_approve",
    "user_verify",
  ]);

  const handleAddEmployee = () => {
    if (!newEmployee.name || !newEmployee.email) {
      alert("Please fill in all required fields");
      return;
    }

    const employeeId = `KYC-EMP-${String(employees.length + 1).padStart(3, "0")}`;
    const generatedPassword = Math.random().toString(36).substring(2, 10);

    const addedEmployee: Employee = {
      id: `emp_${Date.now()}`,
      employeeId,
      name: newEmployee.name,
      email: newEmployee.email,
      phone: newEmployee.phone,
      position: newEmployee.position,
      department: newEmployee.department,
      status: "active",
      kycApprovals: 0,
      joinDate: new Date().toISOString().split("T")[0],
      permissions: selectedPermissions,
    };

    setEmployees([...employees, addedEmployee]);

    // Show credentials
    alert(
      `Employee Created Successfully!\n\nEmployee ID: ${employeeId}\nPassword: ${generatedPassword}\n\nShare these credentials securely with the employee.`
    );

    // Reset form
    setNewEmployee({
      name: "",
      email: "",
      phone: "",
      position: "KYC Officer",
      department: "KYC & Compliance",
    });
    setSelectedPermissions(["kyc_approve", "user_verify"]);
    setShowAddModal(false);
  };

  const togglePermission = (perm: string) => {
    setSelectedPermissions((prev) =>
      prev.includes(perm) ? prev.filter((p) => p !== perm) : [...prev, perm]
    );
  };

  const updateEmployeeStatus = (id: string, newStatus: string) => {
    setEmployees(
      employees.map((emp) =>
        emp.id === id ? { ...emp, status: newStatus as any } : emp
      )
    );
  };

  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Unauthorized</h1>
          <Link href="/" className="text-blue-400 hover:underline">
            Go back to home
          </Link>
        </div>
      </div>
    );
  }

  const statusColors: Record<string, string> = {
    active: "bg-green-100 text-green-800",
    inactive: "text-yellow-800 bg-yellow-100",
    suspended: "bg-red-100 text-red-800",
  };

  const permissionLabels: Record<string, string> = {
    kyc_approve: "KYC Approval",
    user_verify: "User Verification",
    merchant_verify: "Merchant Verification",
    dispute_resolve: "Dispute Resolution",
    report_access: "Report Access",
    refund_process: "Process Refunds",
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 pb-12">
      {/* Header */}
      <header className="bg-slate-800 shadow-md border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex justify-between items-center">
            <div>
              <Link href="/admin" className="text-blue-400 hover:text-blue-300 text-sm mb-2 inline-block">
                ← Back to Dashboard
              </Link>
              <h1 className="text-3xl font-bold text-white">Employee Management</h1>
              <p className="text-slate-300 mt-1">Register and manage KYC officers and employees</p>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition"
            >
              + Add Employee
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Statistics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-slate-700 rounded-xl p-6 border border-slate-600">
            <p className="text-slate-300 text-sm mb-2">Total Employees</p>
            <p className="text-3xl font-bold text-white">{employees.length}</p>
          </div>
          <div className="bg-slate-700 rounded-xl p-6 border border-slate-600">
            <p className="text-slate-300 text-sm mb-2">Active Employees</p>
            <p className="text-3xl font-bold text-green-400">
              {employees.filter((e) => e.status === "active").length}
            </p>
          </div>
          <div className="bg-slate-700 rounded-xl p-6 border border-slate-600">
            <p className="text-slate-300 text-sm mb-2">Total KYC Approvals</p>
            <p className="text-3xl font-bold text-blue-400">
              {employees.reduce((sum, e) => sum + e.kycApprovals, 0)}
            </p>
          </div>
          <div className="bg-slate-700 rounded-xl p-6 border border-slate-600">
            <p className="text-slate-300 text-sm mb-2">Avg Approvals/Employee</p>
            <p className="text-3xl font-bold text-yellow-400">
              {Math.round(employees.reduce((sum, e) => sum + e.kycApprovals, 0) / employees.length)}
            </p>
          </div>
        </div>

        {/* Employees Table */}
        <div className="bg-slate-700 rounded-xl border border-slate-600 overflow-hidden shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-800 border-b border-slate-600">
                <tr>
                  <th className="px-6 py-4 font-semibold text-white">Employee ID</th>
                  <th className="px-6 py-4 font-semibold text-white">Name</th>
                  <th className="px-6 py-4 font-semibold text-white">Email</th>
                  <th className="px-6 py-4 font-semibold text-white">Position</th>
                  <th className="px-6 py-4 font-semibold text-white">KYC Approvals</th>
                  <th className="px-6 py-4 font-semibold text-white">Join Date</th>
                  <th className="px-6 py-4 font-semibold text-white">Status</th>
                  <th className="px-6 py-4 font-semibold text-white">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-600">
                {employees.map((employee) => (
                  <tr key={employee.id} className="hover:bg-slate-600 transition">
                    <td className="px-6 py-4 font-mono text-blue-300">{employee.employeeId}</td>
                    <td className="px-6 py-4 text-white font-medium">{employee.name}</td>
                    <td className="px-6 py-4 text-slate-300">{employee.email}</td>
                    <td className="px-6 py-4 text-slate-300">{employee.position}</td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-semibold">
                        {employee.kycApprovals}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-300">{employee.joinDate}</td>
                    <td className="px-6 py-4">
                      <select
                        value={employee.status}
                        onChange={(e) => updateEmployeeStatus(employee.id, e.target.value)}
                        className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer border-none ${
                          statusColors[employee.status]
                        }`}
                      >
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                        <option value="suspended">Suspended</option>
                      </select>
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-blue-400 hover:text-blue-300 font-semibold">
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Permissions Legend */}
        <div className="mt-8 bg-slate-700 rounded-xl p-6 border border-slate-600">
          <h3 className="text-lg font-bold text-white mb-4">Available Permissions</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {Object.entries(permissionLabels).map(([key, label]) => (
              <div key={key} className="flex items-center space-x-3">
                <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                <span className="text-slate-300">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add Employee Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-xl border border-slate-600 max-w-2xl w-full max-h-96 overflow-y-auto shadow-2xl">
            <div className="sticky top-0 bg-slate-800 border-b border-slate-600 px-6 py-4 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">Add New Employee</h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-white text-2xl"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4">
              {/* Name */}
              <div>
                <label className="block text-white font-medium mb-2">Full Name *</label>
                <input
                  type="text"
                  value={newEmployee.name}
                  onChange={(e) => setNewEmployee({ ...newEmployee, name: e.target.value })}
                  placeholder="Enter employee name"
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-white font-medium mb-2">Email Address *</label>
                <input
                  type="email"
                  value={newEmployee.email}
                  onChange={(e) => setNewEmployee({ ...newEmployee, email: e.target.value })}
                  placeholder="employee@cryptohut.com"
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-white font-medium mb-2">Phone Number</label>
                <input
                  type="tel"
                  value={newEmployee.phone}
                  onChange={(e) => setNewEmployee({ ...newEmployee, phone: e.target.value })}
                  placeholder="+91-9876543210"
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Position and Department */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white font-medium mb-2">Position</label>
                  <select
                    value={newEmployee.position}
                    onChange={(e) => setNewEmployee({ ...newEmployee, position: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                  >
                    <option>KYC Officer</option>
                    <option>Senior KYC Officer</option>
                    <option>KYC Manager</option>
                  </select>
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">Department</label>
                  <select
                    value={newEmployee.department}
                    onChange={(e) => setNewEmployee({ ...newEmployee, department: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                  >
                    <option>KYC & Compliance</option>
                    <option>Operations</option>
                    <option>Support</option>
                  </select>
                </div>
              </div>

              {/* Permissions */}
              <div>
                <label className="block text-white font-medium mb-3">Permissions</label>
                <div className="space-y-2">
                  {Object.entries(permissionLabels).map(([key, label]) => (
                    <label key={key} className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedPermissions.includes(key)}
                        onChange={() => togglePermission(key)}
                        className="w-4 h-4 rounded border-slate-600 cursor-pointer"
                      />
                      <span className="text-slate-300">{label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-6">
                <button
                  onClick={handleAddEmployee}
                  className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition"
                >
                  Create Employee
                </button>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-6 py-3 bg-slate-700 text-white rounded-lg font-semibold hover:bg-slate-600 transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
