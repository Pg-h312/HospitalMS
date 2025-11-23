import React from "react";

export default function Management() {
  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h1 className="text-2xl font-bold mb-4">Doctor Management</h1>

      {/* Search + Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <input
          type="text"
          placeholder="Search doctor..."
          className="w-full sm:w-1/2 px-4 py-2 border rounded-lg focus:ring focus:ring-blue-300"
        />

        <button className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          + Add Doctor
        </button>
      </div>

      {/* Doctor Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border rounded-lg">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="px-4 py-2 border">Name</th>
              <th className="px-4 py-2 border">Department</th>
              <th className="px-4 py-2 border">Phone</th>
              <th className="px-4 py-2 border">Status</th>
              <th className="px-4 py-2 border">Actions</th>
            </tr>
          </thead>

          <tbody>
            {/* Example Doctor Row */}
            <tr className="hover:bg-gray-50">
              <td className="px-4 py-2 border">Dr. Rahul Sharma</td>
              <td className="px-4 py-2 border">Cardiology</td>
              <td className="px-4 py-2 border">9876543210</td>
              <td className="px-4 py-2 border">
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                  Active
                </span>
              </td>
              <td className="px-4 py-2 border">
                <button className="text-blue-600 hover:underline mr-3">
                  Edit
                </button>
                <button className="text-red-600 hover:underline">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
