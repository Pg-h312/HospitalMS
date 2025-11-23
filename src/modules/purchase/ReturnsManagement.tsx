import React from "react";

export default function ReturnsManagement() {
  return (
    <div
      className="bg-white p-6 sm:p-8 md:p-10 rounded-2xl shadow w-full max-w-4xl mx-auto 
                 transition-all"
    >
      {/* Page Title */}
      <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">Returns Management</h1>

      {/* Subtitle */}
      <p className="text-gray-600 mt-3 text-sm sm:text-base">
        Handle item returns, update stock adjustments, and track supplier return logs.
      </p>

      {/* Responsive Grid */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

        <div className="p-4 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="font-semibold">Initiate Return</h2>
          <p className="text-gray-500 text-sm mt-1">
            Start a return request for damaged or incorrect items.
          </p>
        </div>

        <div className="p-4 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="font-semibold">Return Status</h2>
          <p className="text-gray-500 text-sm mt-1">
            Track pending and approved return requests.
          </p>
        </div>

        <div className="p-4 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="font-semibold">Supplier Return Log</h2>
          <p className="text-gray-500 text-sm mt-1">
            View history of items returned to suppliers.
          </p>
        </div>

      </div>
    </div>
  );
}
