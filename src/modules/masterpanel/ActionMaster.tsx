import React, { useState } from "react";

interface Action {
  id: number;
  actionName: string;
  description: string;
  status: string;
}

export default function ActionMaster() {
  const [actions, setActions] = useState<Action[]>([]);
  const [form, setForm] = useState({
    actionName: "",
    description: "",
    status: "Active",
  });

  const [editId, setEditId] = useState<number | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.actionName || !form.description) return;

    if (editId) {
      // Update action
      setActions((prev) =>
        prev.map((a) => (a.id === editId ? { ...a, ...form } : a))
      );
      setEditId(null);
    } else {
      // Add new action
      setActions([...actions, { id: Date.now(), ...form }]);
    }

    setForm({
      actionName: "",
      description: "",
      status: "Active",
    });
  };

  const handleEdit = (action: Action) => {
    setForm({
      actionName: action.actionName,
      description: action.description,
      status: action.status,
    });
    setEditId(action.id);
  };

  const handleDelete = (id: number) => {
    setActions(actions.filter((a) => a.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <h1 className="text-2xl font-semibold text-gray-700">Action Master</h1>

      {/* Form Card */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-lg font-semibold mb-4">
          {editId ? "Edit Action" : "Add New Action"}
        </h2>

        {/* Form Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            name="actionName"
            value={form.actionName}
            onChange={handleChange}
            placeholder="Action Name"
            className="border rounded-md px-3 py-2 w-full"
          />

          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="border rounded-md px-3 py-2 w-full"
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Description"
            rows={3}
            className="border rounded-md px-3 py-2 w-full md:col-span-2"
          ></textarea>
        </div>

        {/* Save Button */}
        <button
          onClick={handleSubmit}
          className="mt-4 px-5 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
        >
          {editId ? "Update Action" : "Save Action"}
        </button>
      </div>

      {/* Action List */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-lg font-semibold mb-4">Action List</h2>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="p-3 border">Action Name</th>
                <th className="p-3 border">Description</th>
                <th className="p-3 border">Status</th>
                <th className="p-3 border text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {actions.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="p-4 text-center text-gray-500 italic"
                  >
                    No actions added yet.
                  </td>
                </tr>
              )}

              {actions.map((action) => (
                <tr key={action.id} className="hover:bg-gray-50">
                  <td className="p-3 border">{action.actionName}</td>
                  <td className="p-3 border">{action.description}</td>
                  <td className="p-3 border">{action.status}</td>
                  <td className="p-3 border text-center space-x-3">
                    <button
                      onClick={() => handleEdit(action)}
                      className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(action.id)}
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
