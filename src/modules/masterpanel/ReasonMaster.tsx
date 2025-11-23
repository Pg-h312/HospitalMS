import React, { useState } from "react";
import { Plus, Search, Edit, Trash2 } from "lucide-react";

export default function ReasonMaster() {
  const [search, setSearch] = useState("");

  // Sample Data (Replace with API later)
  const reasons = [
    { id: 1, reason: "Patient Not Available", type: "Cancellation" },
    { id: 2, reason: "Emergency Case", type: "Priority" },
    { id: 3, reason: "Doctor Not Available", type: "Reschedule" },
  ];

  return (
    <div className="p-4 md:p-6">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Reason Master</h1>

        {/* Add Reason Button */}
        <button className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg shadow transition-all">
          <Plus size={18} />
          Add Reason
        </button>
      </div>

      {/* Search Section */}
      <div className="bg-white p-4 rounded-xl shadow-sm border mb-6">
        <div className="flex items-center gap-2 border rounded-lg px-3 py-2">
          <Search size={18} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search reason..."
            className="w-full outline-none text-gray-700"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Table Section */}
      <div className="overflow-x-auto bg-white rounded-xl shadow-md border">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-gray-100 text-gray-700 text-sm uppercase">
              <th className="p-3 border-b">Reason Name</th>
              <th className="p-3 border-b">Type</th>
              <th className="p-3 border-b text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {reasons.map((item) => (
              <tr
                key={item.id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="p-3">{item.reason}</td>
                <td className="p-3">{item.type}</td>

                <td className="p-3 flex justify-center gap-3">
                  {/* Edit Button */}
                  <button className="p-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white shadow">
                    <Edit size={16} />
                  </button>

                  {/* Delete Button */}
                  <button className="p-2 bg-red-600 hover:bg-red-700 rounded-lg text-white shadow">
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}
