import React from "react";

export default function Account() {
  return (
    <div className="max-w-2xl bg-white rounded-lg shadow p-6">
      <h1 className="text-xl font-bold mb-2">Account</h1>
      <p className="text-gray-600 mb-4">Profile and account settings.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-gray-600">Name</label>
          <div className="mt-1">Dr. Priya Gupta</div>
        </div>
        <div>
          <label className="block text-sm text-gray-600">Role</label>
          <div className="mt-1">Administrator</div>
        </div>
      </div>
    </div>
  );
}
