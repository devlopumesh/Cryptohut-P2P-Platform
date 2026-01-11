// Admin: Employee Management (KYC Approvers)
"use client";

import { useState } from "react";
import Link from "next/link";

export default function EmployeeManagement() {
  const [employees, setEmployees] = useState([
    {
      id: "kyc_emp_001",
      name: "Rajesh Kumar",
      email: "rajesh@cryptohut.com",
      role: "KYC Approver",
      status: "Active",
      joinDate: "2024-01-15",
      approvalsCount: 1245,
    },
    {
      id: "kyc_emp_002",
      name: "Priya Sharma",
      email: "priya@cryptohut.com",
      role: "KYC Approver",
      status: "Active",
      joinDate: "2024-02-20",
      approvalsCount: 987,
    },
    {
      id: "kyc_emp_003",
      name: "Amit Patel",
      email: "amit@cryptohut.com",
      role: "KYC Approver",
      status: "Inactive",
      joinDate: "2023-12-10",
      approvalsCount: 456,
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleAddEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const newEmployee = {
      id: `kyc_emp_${String(employees.length + 1).padStart(3, "0")}`,
      name: formData.name,
      email: formData.email,
      role: "KYC Approver",
      status: "Active",
      joinDate: new Date().toISOString().split("T")[0],
      approvalsCount: 0,
    };

    setEmployees([...employees, newEmployee]);
    setFormData({ name: "", email: "", password: "", confirmPassword: "" });
    setShowForm(false);
    alert(`Employee ${newEmployee.name} registered successfully!`);
  };

  const toggleEmployeeStatus = (id: string) => {
    setEmployees(
      employees.map((emp) =>
        emp.id === id
          ? { ...emp, status: emp.status === "Active" ? "Inactive" : "Active" }
          : emp
      )
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800">
      {/* Header */}
      <header className="bg-slate-800 shadow-md border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-white">KYC Employee Management</h1>
              <p className="text-slate-300 mt-1">Register and manage KYC approval employees</p>
            </div>
            <Link href="/admin/dashboard" className="px-6 py-2 text-slate-300 hover:text-white font-medium">
              ← Back to Dashboard
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Add Employee Button */}
        <div className="mb-8">
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-8 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg font-bold hover:shadow-lg transition"
          >
            {showForm ? "Cancel" : "+ Register New KYC Employee"}
          </button>
        </div>

        {/* Registration Form */}
        {showForm && (
          <div className="bg-slate-700 rounded-xl p-8 border border-slate-600 shadow-lg mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">Register New KYC Approver</h2>
            <form onSubmit={handleAddEmployee} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter full name"
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="employee@cryptohut.com"
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">Password</label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">Confirm Password</label>
                  <input
                    type="password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg font-bold hover:shadow-lg transition"
              >
                Register Employee
              </button>
            </form>
          </div>
        )}

        {/* Employee List */}
        <div className="bg-slate-700 rounded-xl p-8 border border-slate-600 shadow-lg">
          <h2 className="text-2xl font-bold text-white mb-6">Active KYC Employees ({employees.length})</h2>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-600">
                  <th className="px-6 py-3 text-left font-bold text-slate-300">Employee ID</th>
                  <th className="px-6 py-3 text-left font-bold text-slate-300">Name</th>
                  <th className="px-6 py-3 text-left font-bold text-slate-300">Email</th>
                  <th className="px-6 py-3 text-left font-bold text-slate-300">Role</th>
                  <th className="px-6 py-3 text-left font-bold text-slate-300">Approvals</th>
                  <th className="px-6 py-3 text-left font-bold text-slate-300">Join Date</th>
                  <th className="px-6 py-3 text-left font-bold text-slate-300">Status</th>
                  <th className="px-6 py-3 text-left font-bold text-slate-300">Action</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((employee) => (
                  <tr key={employee.id} className="border-b border-slate-600 hover:bg-slate-600/50 transition">
                    <td className="px-6 py-4 text-slate-300">{employee.id}</td>
                    <td className="px-6 py-4 font-semibold text-white">{employee.name}</td>
                    <td className="px-6 py-4 text-slate-300">{employee.email}</td>
                    <td className="px-6 py-4 text-slate-300">{employee.role}</td>
                    <td className="px-6 py-4 text-blue-400 font-semibold">{employee.approvalsCount}</td>
                    <td className="px-6 py-4 text-slate-300">{employee.joinDate}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        employee.status === "Active"
                          ? "bg-green-500/20 text-green-400"
                          : "bg-gray-500/20 text-gray-400"
                      }`}>
                        {employee.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => toggleEmployeeStatus(employee.id)}
                          className={`px-3 py-1 rounded text-xs font-semibold transition ${
                            employee.status === "Active"
                              ? "bg-red-600 hover:bg-red-700 text-white"
                              : "bg-green-600 hover:bg-green-700 text-white"
                          }`}
                        >
                          {employee.status === "Active" ? "Deactivate" : "Activate"}
                        </button>
                        <button className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-semibold transition">
                          Edit
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Summary */}
          <div className="mt-8 pt-6 border-t border-slate-600">
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <p className="text-slate-300 text-sm mb-2">Total Employees</p>
                <p className="text-2xl font-bold text-white">{employees.length}</p>
              </div>
              <div>
                <p className="text-slate-300 text-sm mb-2">Active Employees</p>
                <p className="text-2xl font-bold text-green-400">{employees.filter(e => e.status === "Active").length}</p>
              </div>
              <div>
                <p className="text-slate-300 text-sm mb-2">Total Approvals Processed</p>
                <p className="text-2xl font-bold text-blue-400">{employees.reduce((sum, e) => sum + e.approvalsCount, 0).toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
