import Loader from "./Loader";
import { formatDate } from "../utils/formatDate";

export default function BrokersList({ brokers, loading, onEdit, onDelete }) {

  if (loading) {
    return (
      <Loader name="Brokers"/>
    );
  }
  return (
    <div className="flex justify-center items-center w-full px-2 sm:px-0 max-w-[100vw] sm:max-w-none overflow-hidden">
      <div className="w-full bg-[#191919] p-2 sm:p-8 rounded-xl shadow-xl max-w-[calc(100vw-16px)] sm:max-w-none">
        <h1 className="text-base sm:text-xl mb-2 sm:mb-6 font-medium text-white">Brokers List</h1>

        <div className="overflow-x-auto max-w-full">
          <table className="text-left w-full text-gray-300 border-collapse min-w-[420px]">
            {/* Table Header */}
            <thead>
              <tr className="bg-[#1c1c1c] text-[10px] sm:text-sm">
                <th className="py-1.5 px-1.5 sm:py-4 sm:px-6 whitespace-nowrap">Name</th>
                <th className="py-1.5 px-1.5 sm:py-4 sm:px-6 whitespace-nowrap">Email</th>
                <th className="py-1.5 px-1.5 sm:py-4 sm:px-6 whitespace-nowrap">Contact</th>
                <th className="py-1.5 px-1.5 sm:py-4 sm:px-6 whitespace-nowrap">Created At</th>
                <th className="py-1.5 px-1.5 sm:py-4 sm:px-6 text-center whitespace-nowrap">Actions</th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="text-[10px] sm:text-sm">
              {brokers?.map((b, i) => (
                <tr
                  key={i}
                  className="border-b border-gray-800 hover:bg-[#151515]"
                >
                  <td className="py-1.5 px-1.5 sm:py-4 sm:px-6 whitespace-nowrap">{b?.brokerName}</td>
                  <td className="py-1.5 px-1.5 sm:py-4 sm:px-6 whitespace-nowrap">{b?.brokerEmail}</td>
                  <td className="py-1.5 px-1.5 sm:py-4 sm:px-6 whitespace-nowrap">{b?.contactNo}</td>
                  <td className="py-1.5 px-1.5 sm:py-4 sm:px-6 whitespace-nowrap">{formatDate(b?.createdAt)}</td>

                  <td className="py-1.5 px-1.5 sm:py-4 sm:px-6">
                    <div className="flex gap-1 sm:gap-3 justify-center flex-nowrap">
                      <button
                        onClick={() => onEdit(b)}
                        className="px-1.5 sm:px-5 py-0.5 sm:py-2 border border-[#C7A762] text-white rounded-md hover:bg-[#C7A762] hover:text-black transition whitespace-nowrap text-[9px] sm:text-sm"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => onDelete(b._id)}
                        className="px-1.5 sm:px-5 py-0.5 sm:py-2 border border-[#AA2B2B] textdelet rounded-md hover:bg-[#AA2B2B] hover:text-white transition whitespace-nowrap text-[9px] sm:text-sm"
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
