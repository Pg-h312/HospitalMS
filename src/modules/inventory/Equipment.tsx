import React from "react";

export default function Equipment() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow w-full max-w-4xl mx-auto 
                    sm:p-8 md:p-10 lg:p-12 transition-all">
      <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">
        Equipment Inventory
      </h1>

      <p className="text-gray-600 mt-3 text-sm sm:text-base">
        Manage all hospital equipment, availability, condition, and allocation.
      </p>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="p-4 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="font-semibold">Medical Devices</h2>
          <p className="text-gray-500 text-sm mt-1">Monitors, ventilators, etc.</p>
        </div>

        <div className="p-4 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="font-semibold">Surgical Tools</h2>
          <p className="text-gray-500 text-sm mt-1">Tracking & maintenance</p>
        </div>

        <div className="p-4 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="font-semibold">Support Equipment</h2>
          <p className="text-gray-500 text-sm mt-1">Beds, wheelchairs, stretchers</p>
        </div>
      </div>
    </div>
  );
}
