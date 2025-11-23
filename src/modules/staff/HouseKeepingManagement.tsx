import React from "react";

export default function HouseKeepingManagement() {
  return (
    <div
      className="bg-white p-6 sm:p-8 md:p-10 rounded-2xl shadow w-full max-w-4xl mx-auto 
                 transition-all"
    >
      {/* Page Title */}
      <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">
        Housekeeping Management
      </h1>

      {/* Subtitle */}
      <p className="text-gray-600 mt-3 text-sm sm:text-base">
        Manage housekeeping tasks, room cleaning schedules, staff assignment, and workflow updates.
      </p>

      {/* Responsive Grid */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

        <div className="p-4 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="font-semibold">Cleaning Schedule</h2>
          <p className="text-gray-500 text-sm mt-1">
            Track room cleaning routines and frequency.
          </p>
        </div>

        <div className="p-4 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="font-semibold">Task Assignment</h2>
          <p className="text-gray-500 text-sm mt-1">
            Assign tasks to housekeeping staff efficiently.
          </p>
        </div>

        <div className="p-4 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="font-semibold">Status Monitoring</h2>
          <p className="text-gray-500 text-sm mt-1">
            Track completed, pending, and ongoing tasks.
          </p>
        </div>

      </div>
    </div>
  );
}
