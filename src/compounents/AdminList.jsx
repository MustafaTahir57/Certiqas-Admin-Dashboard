import { useState, useEffect } from "react";
import { getAllAdmins, deleteAdmin } from "../api/admin/adminServices";
import toast from "react-hot-toast";
import Loader from "./Loader";
export default function AdminList({ onEdit, onDelete, refreshTrigger }) {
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


  if (loading) {
    return (
       <Loader name="Admins"/>
    );
  }

  return (
    <div className="flex justify-center items-center w-full px-2 sm:px-0">
      <div className="w-full bg-[#191919] p-2 sm:p-8 rounded-xl shadow-xl">
        <h1 className="text-base sm:text-xl mb-3 sm:mb-6 font-medium text-white px-1 sm:px-0">Admin List</h1>

        <div className="tablessss">
          <table
            className="w-full text-left text-gray-300 border-collapse min-w-[520px]"
            style={{ fontSize: "12px" }}
          >
            {/* Table Header */}
            <thead>
              <tr className="bg-[#1c1c1c] text-xs sm:text-sm">
                <th className="p-1.5 sm:py-4 sm:px-6 whitespace-nowrap">Name</th>
                <th className="p-1.5 sm:py-4 sm:px-6 whitespace-nowrap">Email</th>
                <th className="p-1.5 sm:py-4 sm:px-6 whitespace-nowrap">Role</th>
                <th className="p-1.5 sm:py-4 sm:px-6 text-center whitespace-nowrap">Actions</th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="text-xs sm:text-sm">
              {admin?.map((b, i) => (
                <tr
                  key={i}
                  className="border-b border-gray-800 hover:bg-[#151515]"
                >
                  <td className="p-1.5 sm:py-4 sm:px-6 whitespace-nowrap">{b?.name}</td>
                  <td className="p-1.5 sm:py-4 sm:px-6 whitespace-nowrap">{b?.email}</td>
                  <td className="p-1.5 sm:py-4 sm:px-6 whitespace-nowrap">{b?.role}</td>

                  <td className="p-1.5 sm:py-4 sm:px-6">
                    <div className="flex gap-1 sm:gap-3 justify-center flex-nowrap">
                      <button
                        className="px-2 sm:px-5 py-1 sm:py-2 border border-[#C7A762] text-white rounded-md hover:bg-[#C7A762] hover:text-black transition whitespace-nowrap text-[10px] sm:text-sm"
                        onClick={() => onEdit(b)}
                      >
                        Edit
                      </button>

                      <button
                        className="px-2 sm:px-5 py-1 sm:py-2 border border-[#AA2B2B] textdelet rounded-md hover:bg-[#AA2B2B] hover:text-white transition whitespace-nowrap text-[10px] sm:text-sm"
                        onClick={() => onDelete(b._id)}
                      >
                        Delete
                      </button>
                    </div>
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
