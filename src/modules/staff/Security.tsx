import React from "react";

export default function Security() {
  return (
    <div
      className="bg-white p-6 sm:p-8 md:p-10 rounded-2xl shadow w-full max-w-4xl mx-auto 
                 transition-all"
    >
      {/* Page Title */}
      <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">
        Security Management
      </h1>

      {/* Subtitle */}
      <p className="text-gray-600 mt-3 text-sm sm:text-base">
        Manage security operations including access control, patrol logs, and incident reporting.
      </p>

      {/* Responsive Grid */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

        <div className="p-4 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="font-semibold">Access Control</h2>
          <p className="text-gray-500 text-sm mt-1">
            Monitor and manage staff, visitor, and vendor access.
          </p>
        </div>

        <div className="p-4 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="font-semibold">Patrol Monitoring</h2>
          <p className="text-gray-500 text-sm mt-1">
            Track routine security patrols and checkpoints.
          </p>
        </div>

        <div className="p-4 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="font-semibold">Incident Reporting</h2>
          <p className="text-gray-500 text-sm mt-1">
            Log incidents, follow-ups, and status updates.
          </p>
        </div>

      </div>
    </div>
  );
}
