import React from "react";

export default function OPD() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow max-w-5xl mx-auto w-full">
      <h1 className="text-2xl font-bold mb-6">OPD (Out-Patient Department)</h1>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Card 1 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">New Patient</h2>
          <p className="text-sm text-gray-600 mt-1">
            Register new OPD patients and capture basic details.
          </p>
        </div>

        {/* Card 2 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Consultation</h2>
          <p className="text-sm text-gray-600 mt-1">
            Manage doctor consultations and notes.
          </p>
        </div>

        {/* Card 3 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Prescription</h2>
          <p className="text-sm text-gray-600 mt-1">
            Create and track patient prescriptions easily.
          </p>
        </div>

        {/* Card 4 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">OPD Billing</h2>
          <p className="text-sm text-gray-600 mt-1">
            Generate billing for outpatient services.
          </p>
        </div>

        {/* Card 5 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Follow-Up</h2>
          <p className="text-sm text-gray-600 mt-1">
            Schedule and track follow-up appointments.
          </p>
        </div>

      </div>
    </div>
  );
}
