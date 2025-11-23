import React from "react";

export default function HistoricalData() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow max-w-5xl mx-auto w-full">
      <h1 className="text-2xl font-bold mb-6">Historical Data</h1>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Card 1 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Patient Records</h2>
          <p className="text-sm text-gray-600 mt-1">
            Access past medical and visit history.
          </p>
        </div>

        {/* Card 2 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Lab Reports</h2>
          <p className="text-sm text-gray-600 mt-1">
            View archived lab tests and diagnostic reports.
          </p>
        </div>

        {/* Card 3 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Billing History</h2>
          <p className="text-sm text-gray-600 mt-1">
            Check old invoices, payments and transactions.
          </p>
        </div>

      </div>
    </div>
  );
}
