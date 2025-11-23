import React from "react";

export default function LabResult() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow max-w-5xl mx-auto w-full">
      <h1 className="text-2xl font-bold mb-6">Lab Test Results</h1>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Card 1 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Blood Test</h2>
          <p className="text-sm text-gray-600 mt-1">
            Hemoglobin, RBC, WBC, Platelets and more.
          </p>
        </div>

        {/* Card 2 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">X-Ray Reports</h2>
          <p className="text-sm text-gray-600 mt-1">
            Chest, limb, and other diagnostic imaging results.
          </p>
        </div>

        {/* Card 3 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Urine Test</h2>
          <p className="text-sm text-gray-600 mt-1">
            Routine urinalysis and detailed parameters.
          </p>
        </div>

        {/* Card 4 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">MRI / CT Scan</h2>
          <p className="text-sm text-gray-600 mt-1">
            Detailed imaging reports and findings.
          </p>
        </div>

        {/* Card 5 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Pathology Reports</h2>
          <p className="text-sm text-gray-600 mt-1">
            Biopsy, histopathology, and microscopic analysis.
          </p>
        </div>

        {/* Card 6 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Download Results</h2>
          <p className="text-sm text-gray-600 mt-1">
            Access and download the detailed lab result PDFs.
          </p>
        </div>

      </div>
    </div>
  );
}
