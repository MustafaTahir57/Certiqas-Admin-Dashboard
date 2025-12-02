import Loader from "./Loader";
import { formatDate } from "../utils/formatDate";

export default function BrokersList({ brokers, loading, onEdit, onDelete }) {

  if (loading) {
    return (
      <Loader name="Brokers"/>
    );
  }
  return (
    <div className="flex justify-center items-center w-full  ">
      <div className="w-full max-w-6xl bg-[#191919] p-6 rounded-xl shadow-xl overflow-x-auto">
        <h1 className="text-xl mb-6 font-medium text-white">Brokers List</h1>

        <table className="w-full text-left text-gray-300 border-collapse" style={{ fontSize: "14px" }}>
          {/* Table Header */}
          <thead>
            <tr className="bg-[#1c1c1c]">
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Contact</th>
              <th className="p-4">Created At</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {brokers?.map((b, i) => (
              <tr
                key={i}
                className="border-b border-gray-800 hover:bg-[#151515]"
              >
                <td className="p-4">{b?.brokerName}</td>
                <td className="p-4">{b?.brokerEmail}</td>
                <td className="p-4">{b?.contactNo}</td>
                <td className="p-4">{formatDate(b?.createdAt)}</td>

                <td className="p-4 flex gap-3 justify-center">
                  <button
                    onClick={() => onEdit(b)}
                    className="px-4 py-2 border border-[#C7A762] text-white rounded-md hover:bg-[#C7A762] hover:text-black transition"
                    style={{ fontSize: "14px" }}
                  >
                    Edit Details
                  </button>

                  <button
                    onClick={() => onDelete(b._id)}
                    className="px-4 py-2 border border-[#AA2B2B] textdelet rounded-md hover:bg-[#AA2B2B] hover:text-white transition"
                    style={{ fontSize: "14px" }}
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
