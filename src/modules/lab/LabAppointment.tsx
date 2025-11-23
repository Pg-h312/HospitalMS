import React from "react";

export default function LabAppointment() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow max-w-5xl mx-auto w-full">
      <h1 className="text-2xl font-bold mb-6">Lab Test Appointment</h1>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Card 1 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Book Test</h2>
          <p className="text-sm text-gray-600 mt-1">
            Schedule blood tests, scans, and other diagnostics.
          </p>
        </div>

        {/* Card 2 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Upcoming Appointments</h2>
          <p className="text-sm text-gray-600 mt-1">
            View all scheduled lab tests for patients.
          </p>
        </div>

        {/* Card 3 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Completed Tests</h2>
          <p className="text-sm text-gray-600 mt-1">
            Review completed tests and their results.
          </p>
        </div>

        {/* Card 4 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Technician Assignment</h2>
          <p className="text-sm text-gray-600 mt-1">
            Assign technicians to lab appointments.
          </p>
        </div>

        {/* Card 5 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Test Preparation</h2>
          <p className="text-sm text-gray-600 mt-1">
            Instructions for fasting, medication, and pre-test steps.
          </p>
        </div>

      </div>
    </div>
  );
}
