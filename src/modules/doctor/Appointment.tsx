import React from "react";

export default function Appointment() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow max-w-5xl mx-auto w-full">
      <h1 className="text-2xl font-bold mb-6">Doctor Appointments</h1>

      {/* Appointment Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Card 1 */}
        <div className="p-4 rounded-xl border shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">New Appointment</h2>
          <p className="text-sm text-gray-600 mt-1">
            Schedule a meeting between doctor and patient.
          </p>
        </div>

        {/* Card 2 */}
        <div className="p-4 rounded-xl border shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Upcoming Appointments</h2>
          <p className="text-sm text-gray-600 mt-1">
            View all planned consultations.
          </p>
        </div>

        {/* Card 3 */}
        <div className="p-4 rounded-xl border shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Appointment History</h2>
          <p className="text-sm text-gray-600 mt-1">
            Check past appointment records.
          </p>
        </div>

      </div>
    </div>
  );
}
