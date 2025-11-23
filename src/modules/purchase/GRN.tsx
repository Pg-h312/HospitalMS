import React from "react";

export default function GRN() {
  return (
    <div
      className="bg-white p-6 sm:p-8 md:p-10 rounded-2xl shadow w-full max-w-4xl mx-auto 
                 transition-all"
    >
      <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">
        Goods Received Note (GRN)
      </h1>

      <p className="text-gray-600 mt-3 text-sm sm:text-base">
        Manage goods received, verify quantities, update stock, and track supplier deliveries.
      </p>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="p-4 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="font-semibold">Received Items</h2>
          <p className="text-gray-500 text-sm mt-1">Track delivered stock</p>
        </div>

        <div className="p-4 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="font-semibold">Quantity Verification</h2>
          <p className="text-gray-500 text-sm mt-1">Verify received vs ordered</p>
        </div>

        <div className="p-4 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="font-semibold">Supplier Delivery Log</h2>
          <p className="text-gray-500 text-sm mt-1">Maintain delivery records</p>
        </div>
      </div>
    </div>
  );
}
