import React from "react";

export default function Invoicing() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow max-w-5xl mx-auto w-full">
      <h1 className="text-2xl font-bold mb-6">Invoicing / Billing</h1>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Card 1 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Create Invoice</h2>
          <p className="text-sm text-gray-600 mt-1">
            Generate bills for patient visits, tests, and treatments.
          </p>
        </div>

        {/* Card 2 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Payment Status</h2>
          <p className="text-sm text-gray-600 mt-1">
            Track pending, paid, and overdue invoices.
          </p>
        </div>

        {/* Card 3 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Transaction History</h2>
          <p className="text-sm text-gray-600 mt-1">
            View all payment logs and billing activities.
          </p>
        </div>

        {/* Card 4 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Insurance Claims</h2>
          <p className="text-sm text-gray-600 mt-1">
            Manage and process insurance-related billing.
          </p>
        </div>

        {/* Card 5 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Download Bills</h2>
          <p className="text-sm text-gray-600 mt-1">
            Export invoices as PDF or digital copies.
          </p>
        </div>

      </div>
    </div>
  );
}
