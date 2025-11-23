import React, { useState } from "react";
import { Plus, Search, Edit, Trash2, Phone, Mail } from "lucide-react";

export default function VendorMaster() {
  const [search, setSearch] = useState("");

  // Sample Data (Replace with API later)
  const vendors = [
    {
      id: 1,
      vendorName: "MedLife Supplies",
      contactPerson: "Rahul Sharma",
      phone: "+91 98765 12345",
      email: "support@medlife.com",
    },
    {
      id: 2,
      vendorName: "HealthPlus Pharmaceuticals",
      contactPerson: "Anita Verma",
      phone: "+91 99876 54321",
      email: "sales@healthplus.com",
    },
    {
      id: 3,
      vendorName: "SurgiTech Solutions",
      contactPerson: "Karan Patel",
      phone: "+91 90909 12121",
      email: "info@surgitech.in",
    },
  ];

  return (
    <div className="p-4 md:p-6">

      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Vendor Master</h1>

        {/* Add Vendor Button */}
        <button className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg shadow transition-all">
          <Plus size={18} />
          Add Vendor
        </button>
      </div>

      {/* Search Field */}
      <div className="bg-white p-4 rounded-xl shadow-sm border mb-6">
        <div className="flex items-center gap-2 border rounded-lg px-3 py-2">
          <Search size={18} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search vendor..."
            className="w-full outline-none text-gray-700"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white rounded-xl shadow-md border">
        <table className="w-full border-collapse text-left">

          <thead>
            <tr className="bg-gray-100 text-gray-700 text-sm uppercase">
              <th className="p-3 border-b">Vendor Name</th>
              <th className="p-3 border-b">Contact Person</th>
              <th className="p-3 border-b">Phone</th>
              <th className="p-3 border-b">Email</th>
              <th className="p-3 border-b text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {vendors.map((vendor) => (
              <tr
                key={vendor.id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="p-3 font-medium">{vendor.vendorName}</td>
                <td className="p-3">{vendor.contactPerson}</td>

                {/* Phone */}
                <td className="p-3 flex items-center gap-2">
                  <Phone size={16} className="text-blue-600" />
                  {vendor.phone}
                </td>

                {/* Email */}
                <td className="p-3 flex items-center gap-2">
                  <Mail size={16} className="text-green-600" />
                  {vendor.email}
                </td>

                {/* Actions */}
                <td className="p-3 flex justify-center gap-3">
                  <button className="p-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white shadow">
                    <Edit size={16} />
                  </button>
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
