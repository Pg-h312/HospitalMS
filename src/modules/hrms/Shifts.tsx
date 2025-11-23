import React from "react";

export default function Shifts() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow max-w-5xl mx-auto w-full">
      <h1 className="text-2xl font-bold mb-6">Shifts</h1>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Morning Shift */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Morning Shift</h2>
          <p className="text-sm text-gray-600 mt-1">
            6:00 AM – 2:00 PM  
          </p>
        </div>

        {/* Evening Shift */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Evening Shift</h2>
          <p className="text-sm text-gray-600 mt-1">
            2:00 PM – 10:00 PM
          </p>
        </div>

        {/* Night Shift */}
        <div className="p-5 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold">Night Shift</h2>
          <p className="text-sm text-gray-600 mt-1">
            10:00 PM – 6:00 AM
          </p>
        </div>

      </div>
    </div>
  );
}
