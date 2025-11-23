import React from "react";

export default function Medicine() {
  return (
    <div
      className="bg-white p-6 sm:p-8 md:p-10 rounded-2xl shadow w-full max-w-4xl mx-auto 
                 transition-all"
    >
      <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">
        Medicine Inventory
      </h1>

      <p className="text-gray-600 mt-3 text-sm sm:text-base">
        Track medicine stock levels, expiry dates, suppliers, and usage logs.
      </p>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="p-4 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="font-semibold">Stock Levels</h2>
          <p className="text-gray-500 text-sm mt-1">Monitor available medicines</p>
        </div>

        <div className="p-4 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="font-semibold">Expiry Tracking</h2>
          <p className="text-gray-500 text-sm mt-1">Auto-alert for expired items</p>
        </div>

        <div className="p-4 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="font-semibold">Suppliers</h2>
          <p className="text-gray-500 text-sm mt-1">Manage vendor details</p>
        </div>
      </div>
    </div>
  );
}
