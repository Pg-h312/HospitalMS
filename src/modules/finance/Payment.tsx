import React from "react";

export default function Payment() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow max-w-5xl mx-auto w-full">
      <h1 className="text-2xl font-bold mb-6">Payment Processing</h1>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Card 1 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Collect Payments</h2>
          <p className="text-sm text-gray-600 mt-1">
            Accept payments for consultations, tests, and procedures.
          </p>
        </div>

        {/* Card 2 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Refund Requests</h2>
          <p className="text-sm text-gray-600 mt-1">
            Manage refunds and adjustment cases easily.
          </p>
        </div>

        {/* Card 3 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Online Payments</h2>
          <p className="text-sm text-gray-600 mt-1">
            Track UPI, card, net banking, and wallet transactions.
          </p>
        </div>

        {/* Card 4 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Pending Dues</h2>
          <p className="text-sm text-gray-600 mt-1">
            View patients with outstanding balances.
          </p>
        </div>

        {/* Card 5 */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Payment Reports</h2>
          <p className="text-sm text-gray-600 mt-1">
            Analyze daily, monthly, and yearly payment summaries.
          </p>
        </div>

      </div>
    </div>
  );
}
