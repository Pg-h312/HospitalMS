import React from "react";

export default function ExportableRecord() {
  return (
    <div className="bg-white p-6 rounded-xl shadow max-w-6xl mx-auto w-full">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Exportable Records
      </h1>

      {/* Export Buttons */}
      <div className="flex flex-wrap gap-3 mb-6">
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition">
          Export as PDF
        </button>
        <button className="bg-green-600 text-white px-4 py-2 rounded-lg shadow hover:bg-green-700 transition">
          Export as Excel
        </button>
        <button className="bg-gray-700 text-white px-4 py-2 rounded-lg shadow hover:bg-gray-800 transition">
          Export as CSV
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto border rounded-lg">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="p-3 border">Record ID</th>
              <th className="p-3 border">Type</th>
              <th className="p-3 border">Date</th>
              <th className="p-3 border">Status</th>
            </tr>
          </thead>

          <tbody>
            {/* Example Rows */}
            <tr className="hover:bg-gray-50">
              <td className="p-3 border text-center">001</td>
              <td className="p-3 border text-center">Patient Report</td>
              <td className="p-3 border text-center">12 Jan 2025</td>
              <td className="p-3 border text-center text-green-600 font-semibold">
                Ready
              </td>
            </tr>

            <tr className="hover:bg-gray-50">
              <td className="p-3 border text-center">002</td>
              <td className="p-3 border text-center">Lab Result</td>
              <td className="p-3 border text-center">14 Jan 2025</td>
              <td className="p-3 border text-center text-yellow-600 font-semibold">
                Pending
              </td>
            </tr>

            <tr className="hover:bg-gray-50">
              <td className="p-3 border text-center">003</td>
              <td className="p-3 border text-center">Invoice</td>
              <td className="p-3 border text-center">16 Jan 2025</td>
              <td className="p-3 border text-center text-green-600 font-semibold">
                Ready
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
