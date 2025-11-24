import { useState, useEffect } from "react";
import { getAllAdmins , deleteAdmin } from "../api/admin/adminServices";
import toast from "react-hot-toast";
export default function AdminList({ onEdit, refreshTrigger }) {
  const [admin, setAdmin] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdmins = async () => {
      setLoading(true);
      try {
        const data = await getAllAdmins();
        setAdmin(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAdmins();
  }, [refreshTrigger]);

  const handleDelete = async (id) => {
    try {
      await deleteAdmin(id);
      toast.success("Admin Deleted!");
      setAdmin((prev) => prev.filter((a) => a._id !== id));
    } catch (err) {
      console.error(err);
      toast.error(err.message || "Failed to delete the admin");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center w-full">
        <div className="w-full max-w-6xl bg-[#191919] p-6 rounded-xl shadow-xl">
          <h1 className="text-xl mb-6 font-medium text-white">Admin List</h1>
          <div className="flex flex-col items-center justify-center py-16">
            <div className="relative w-16 h-16 mb-4">
              <div className="absolute inset-0 border-4 border-[#262626] rounded-full"></div>
              <div className="absolute inset-0 border-4 border-[#C7A762] rounded-full border-t-transparent animate-spin"></div>
            </div>
            <p className="text-gray-400 text-sm">Loading admins...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center w-full  ">
      <div className="w-full max-w-6xl bg-[#191919] p-6 rounded-xl shadow-xl overflow-x-auto">
        <h1 className="text-xl mb-6 font-medium text-white">Admin List</h1>

        <table
          className="w-full text-left text-gray-300 border-collapse"
          style={{ fontSize: "14px" }}
        >
          {/* Table Header */}
          <thead>
            <tr className="bg-[#1c1c1c]">
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Role</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {admin.map((b, i) => (
              <tr
                key={i}
                className="border-b border-gray-800 hover:bg-[#151515]"
              >
                <td className="p-4">{b.name}</td>
                <td className="p-4">{b.email}</td>
                <td className="p-4">{b.role}</td>

                <td className="p-4 flex gap-3 justify-center">
                  <button
                    className="px-4 py-2 border border-[#C7A762] text-white rounded-md hover:bg-[#C7A762] hover:text-black transition"
                    style={{ fontSize: "14px" }}
                    onClick={() => onEdit(b)}
                  >
                    Edit Details
                  </button>

                  <button
                    className="px-4 py-2 border border-[#AA2B2B] textdelet rounded-md hover:bg-[#AA2B2B] hover:text-white transition"
                    style={{ fontSize: "14px" }}
                    onClick={() => handleDelete(b._id)}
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
  );
}
