import React from "react";

export default function Roles() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow max-w-5xl mx-auto w-full">
      <h1 className="text-2xl font-bold mb-6">Roles</h1>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Role 1 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Admin</h2>
          <p className="text-sm text-gray-600 mt-1">
            Manages system access, staff, and hospital operations.
          </p>
        </div>

        {/* Role 2 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Doctor</h2>
          <p className="text-sm text-gray-600 mt-1">
            Diagnoses patients, prescribes treatments, and schedules appointments.
          </p>
        </div>

        {/* Role 3 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Nurse</h2>
          <p className="text-sm text-gray-600 mt-1">
            Patient care, vitals monitoring, and assisting doctors.
          </p>
        </div>

        {/* Role 4 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Technician</h2>
          <p className="text-sm text-gray-600 mt-1">
            Handles lab tests, equipment, and technical procedures.
          </p>
        </div>

        {/* Role 5 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Receptionist</h2>
          <p className="text-sm text-gray-600 mt-1">
            Manages patient entries, appointments, and front-desk operations.
          </p>
        </div>

        {/* Role 6 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Cleaner</h2>
          <p className="text-sm text-gray-600 mt-1">
            Ensures cleanliness and hygiene throughout the facility.
          </p>
        </div>

      </div>
    </div>
  );
}
