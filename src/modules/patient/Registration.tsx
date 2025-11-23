import React from "react";

export default function Registration() {
  return (
    <div className="bg-white p-6 rounded-xl shadow max-w-4xl mx-auto w-full">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Patient Registration
      </h1>

      <form className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* Full Name */}
        <div className="flex flex-col">
          <label className="text-sm font-semibold mb-1">Full Name</label>
          <input
            type="text"
            placeholder="Enter full name"
            className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Age */}
        <div className="flex flex-col">
          <label className="text-sm font-semibold mb-1">Age</label>
          <input
            type="number"
            placeholder="Enter age"
            className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Gender */}
        <div className="flex flex-col">
          <label className="text-sm font-semibold mb-1">Gender</label>
          <select className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none">
            <option value="">Select gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </div>

        {/* Phone */}
        <div className="flex flex-col">
          <label className="text-sm font-semibold mb-1">Phone Number</label>
          <input
            type="text"
            placeholder="Enter phone number"
            className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Address */}
        <div className="md:col-span-2 flex flex-col">
          <label className="text-sm font-semibold mb-1">Address</label>
          <textarea
            rows={3}
            placeholder="Enter full address"
            className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
          ></textarea>
        </div>

        {/* Guardian Name */}
        <div className="flex flex-col">
          <label className="text-sm font-semibold mb-1">Guardian Name</label>
          <input
            type="text"
            placeholder="Enter guardian name"
            className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Admission Date */}
        <div className="flex flex-col">
          <label className="text-sm font-semibold mb-1">Admission Date</label>
          <input
            type="date"
            className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Submit Button */}
        <div className="md:col-span-2 flex justify-end">
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-700 transition"
          >
            Register Patient
          </button>
        </div>
      </form>
    </div>
  );
}
