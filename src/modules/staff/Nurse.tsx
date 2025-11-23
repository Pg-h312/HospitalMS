import React from "react";

export default function Nurse() {
  return (
    <div
      className="bg-white p-6 sm:p-8 md:p-10 rounded-2xl shadow w-full max-w-4xl mx-auto 
                 transition-all"
    >
      {/* Page Title */}
      <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">
        Nurse Management
      </h1>

      {/* Subtitle */}
      <p className="text-gray-600 mt-3 text-sm sm:text-base">
        Manage nurse profiles, shift assignments, workload distribution, and performance tracking.
      </p>

      {/* Responsive Grid */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

        <div className="p-4 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="font-semibold">Nurse Profiles</h2>
          <p className="text-gray-500 text-sm mt-1">
            View and manage nurse information and qualifications.
          </p>
        </div>

        <div className="p-4 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="font-semibold">Shift Scheduling</h2>
          <p className="text-gray-500 text-sm mt-1">
            Manage nurse shifts and ensure proper allocations.
          </p>
        </div>

        <div className="p-4 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="font-semibold">Task Assignments</h2>
          <p className="text-gray-500 text-sm mt-1">
            Assign duties and monitor task completion.
          </p>
        </div>

      </div>
    </div>
  );
}
