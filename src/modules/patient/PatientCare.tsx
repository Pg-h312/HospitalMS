import React from "react";

export default function PatientCare() {
  return (
    <div className="bg-white p-6 rounded-xl shadow max-w-5xl mx-auto w-full">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Patient Care</h1>

      <form className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* Patient ID */}
        <div className="flex flex-col">
          <label className="text-sm font-semibold mb-1">Patient ID</label>
          <input
            type="text"
            placeholder="Enter patient ID"
            className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Nurse Name */}
        <div className="flex flex-col">
          <label className="text-sm font-semibold mb-1">Nurse Name</label>
          <input
            type="text"
            placeholder="Enter nurse name"
            className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Vitals Section */}
        <div className="md:col-span-2 mt-4 p-4 bg-gray-50 rounded-lg border">
          <h2 className="text-lg font-bold mb-3 text-gray-700">Vitals</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Temperature */}
            <div className="flex flex-col">
              <label className="text-sm font-semibold mb-1">
                Temperature (°C)
              </label>
              <input
                type="number"
                placeholder="e.g. 98.6"
                className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            {/* Blood Pressure */}
            <div className="flex flex-col">
              <label className="text-sm font-semibold mb-1">Blood Pressure</label>
              <input
                type="text"
                placeholder="e.g. 120/80"
                className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            {/* Heart Rate */}
            <div className="flex flex-col">
              <label className="text-sm font-semibold mb-1">Heart Rate (BPM)</label>
              <input
                type="number"
                placeholder="e.g. 72"
                className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>
        </div>

        {/* Medications */}
        <div className="md:col-span-2 mt-2">
          <label className="text-sm font-semibold mb-1">Medications</label>
          <textarea
            rows={3}
            placeholder="List medications, dosages, timings..."
            className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
          ></textarea>
        </div>

        {/* Care Notes */}
        <div className="md:col-span-2">
          <label className="text-sm font-semibold mb-1">Care Notes</label>
          <textarea
            rows={4}
            placeholder="Enter patient care notes or observations..."
            className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
          ></textarea>
        </div>

        {/* Submit Button */}
        <div className="md:col-span-2 flex justify-end mt-4">
          <button
            type="submit"
            className="bg-blue-600 text-white px-8 py-2 rounded-lg shadow hover:bg-blue-700 transition"
          >
            Save Care Record
          </button>
        </div>

      </form>
    </div>
  );
}
