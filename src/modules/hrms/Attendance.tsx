import React from "react";

export default function Attendance() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow max-w-5xl mx-auto w-full">
      <h1 className="text-2xl font-bold mb-6">Attendance</h1>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Card 1 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Daily Attendance</h2>
          <p className="text-sm text-gray-600 mt-1">
            Track check-in and check-out of all staff members.
          </p>
        </div>

        {/* Card 2 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Monthly Report</h2>
          <p className="text-sm text-gray-600 mt-1">
            View monthly presence and absence summaries.
          </p>
        </div>

        {/* Card 3 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Leave Management</h2>
          <p className="text-sm text-gray-600 mt-1">
            Approve leave requests and view history.
          </p>
        </div>

      </div>
    </div>
  );
}
