import React, { useState } from "react";

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
}

export default function UserMaster() {
  const [users, setUsers] = useState<User[]>([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "",
    status: "Active",
  });
  const [editId, setEditId] = useState<number | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.role) return;

    if (editId) {
      setUsers((prev) =>
        prev.map((u) => (u.id === editId ? { ...u, ...form } : u))
      );
      setEditId(null);
    } else {
      setUsers([...users, { id: Date.now(), ...form }]);
    }

    setForm({ name: "", email: "", role: "", status: "Active" });
  };

  const handleEdit = (user: User) => {
    setForm({
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
    });
    setEditId(user.id);
  };

  const handleDelete = (id: number) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <h1 className="text-2xl font-semibold text-gray-700">User Master</h1>

      {/* Form Card */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-lg font-semibold mb-4">
          {editId ? "Edit User" : "Add New User"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Full Name"
            className="border rounded-md px-3 py-2 w-full"
          />

          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email Address"
            className="border rounded-md px-3 py-2 w-full"
          />

          <input
            name="role"
            value={form.role}
            onChange={handleChange}
            placeholder="Role (Admin, Doctor, Staff...)"
            className="border rounded-md px-3 py-2 w-full"
          />

          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="border rounded-md px-3 py-2 w-full"
          >
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>

        <button
          onClick={handleSubmit}
          className="mt-4 px-5 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
        >
          {editId ? "Update User" : "Save User"}
        </button>
      </div>

      {/* User List */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-lg font-semibold mb-4">User List</h2>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="p-3 border">Name</th>
                <th className="p-3 border">Email</th>
                <th className="p-3 border">Role</th>
                <th className="p-3 border">Status</th>
                <th className="p-3 border text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {users.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="p-4 text-center text-gray-500 italic"
                  >
                    No users found.
                  </td>
                </tr>
              )}

              {users.map((u) => (
                <tr key={u.id} className="hover:bg-gray-50">
                  <td className="p-3 border">{u.name}</td>
                  <td className="p-3 border">{u.email}</td>
                  <td className="p-3 border">{u.role}</td>
                  <td className="p-3 border">{u.status}</td>
                  <td className="p-3 border text-center space-x-3">
                    <button
                      onClick={() => handleEdit(u)}
                      className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(u.id)}
                      className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
