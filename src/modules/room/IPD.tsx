import React from "react";

export default function IPD() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow max-w-5xl mx-auto w-full">
      <h1 className="text-2xl font-bold mb-6">IPD (In-Patient Department)</h1>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Card 1 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Admitted Patients</h2>
          <p className="text-sm text-gray-600 mt-1">
            View patient details, treatment progress, and room status.
          </p>
        </div>

        {/* Card 2 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Bed Allocation</h2>
          <p className="text-sm text-gray-600 mt-1">
            Manage available beds and assign rooms to patients.
          </p>
        </div>

        {/* Card 3 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Treatment Plans</h2>
          <p className="text-sm text-gray-600 mt-1">
            Monitor medications, procedures, and doctor instructions.
          </p>
        </div>

        {/* Card 4 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Nursing Notes</h2>
          <p className="text-sm text-gray-600 mt-1">
            Track vitals, nursing updates, and daily rounds.
          </p>
        </div>

        {/* Card 5 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Discharge Summary</h2>
          <p className="text-sm text-gray-600 mt-1">
            Generate reports for discharged patients with medications.
          </p>
        </div>

      </div>
    </div>
  );
}
