import React from "react";

export default function PurchaseOrders() {
  return (
    <div
      className="bg-white p-6 sm:p-8 md:p-10 rounded-2xl shadow w-full max-w-4xl mx-auto 
                 transition-all"
    >
      {/* Page Title */}
      <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">Purchase Orders</h1>

      {/* Subtitle */}
      <p className="text-gray-600 mt-3 text-sm sm:text-base">
        Manage supplier purchase orders, track approval, delivery, and status.
      </p>

      {/* Responsive Grid */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        
        <div className="p-4 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="font-semibold">Create Order</h2>
          <p className="text-gray-500 text-sm mt-1">Generate new purchase requests</p>
        </div>

        <div className="p-4 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="font-semibold">Pending Approvals</h2>
          <p className="text-gray-500 text-sm mt-1">Orders awaiting authorization</p>
        </div>

        <div className="p-4 border rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="font-semibold">Delivery Tracking</h2>
          <p className="text-gray-500 text-sm mt-1">Monitor order delivery status</p>
        </div>

      </div>
    </div>
  );
}
