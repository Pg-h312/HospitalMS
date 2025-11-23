import React, { useState } from "react";
import { Plus, Search, Edit, Trash2 } from "lucide-react";

export default function ItemMaster() {
  const [search, setSearch] = useState("");

  // Sample Data (replace with API)
  const items = [
    { id: 1, name: "Syringe 5ml", category: "Consumable", stock: 200, unit: "pcs" },
    { id: 2, name: "Paracetamol 500mg", category: "Medicine", stock: 500, unit: "tablets" },
    { id: 3, name: "Gloves", category: "Safety", stock: 1000, unit: "pairs" },
  ];

  return (
    <div className="p-4 md:p-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Item Master</h1>

        {/* Add Item Button */}
        <button className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg shadow-md transition-all">
          <Plus size={18} />
          Add Item
        </button>
      </div>

      {/* Search bar */}
      <div className="bg-white p-4 rounded-xl shadow-sm border mb-6">
        <div className="flex items-center gap-2 border rounded-lg px-3 py-2">
          <Search size={18} className="text-gray-500" />
          <input
            type="text"
            className="w-full outline-none text-gray-700"
            placeholder="Search item..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Responsive Table */}
      <div className="overflow-x-auto bg-white rounded-xl shadow-md border">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-700 text-sm uppercase">
              <th className="p-3 border-b">Item Name</th>
              <th className="p-3 border-b">Category</th>
              <th className="p-3 border-b">Stock</th>
              <th className="p-3 border-b">Unit</th>
              <th className="p-3 border-b text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {items.map((item) => (
              <tr
                key={item.id}
                className="border-b hover:bg-gray-50 transition-colors"
              >
                <td className="p-3">{item.name}</td>
                <td className="p-3">{item.category}</td>
                <td className="p-3">{item.stock}</td>
                <td className="p-3">{item.unit}</td>

                <td className="p-3 flex items-center justify-center gap-3">
                  {/* Edit Button */}
                  <button className="p-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow">
                    <Edit size={16} />
                  </button>

                  {/* Delete Button */}
                  <button className="p-2 rounded-lg bg-red-600 hover:bg-red-700 text-white shadow">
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
