
import { FiCopy } from "react-icons/fi";
import { useState } from "react";
export default function AddAdminForm({ isOpen, onClose }) {
  if (!isOpen) return null;
  const [code, setCode] = useState("3462");

  const generateCode = () => {
    const newCode = Math.floor(1000 + Math.random() * 9000).toString();
    setCode(newCode);
  };

  const copyCode = () => {
    navigator.clipboard.writeText(code);
  };
  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
      style={{ fontSize: "16px" }}
    >
      <div className="bg-black w-full max-w-5xl p-8 rounded-xl relative shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-white text-2xl hover:text-gray-300"
        >
          ✖
        </button>

        {/* Form Title */}
        {/* <h2 className="text-xl text-white font-semibold mb-6">
          Add New Admin
        </h2> */}

        {/* --- Broker Name --- */}
        <div className="mb-6">
          <label className="block mb-2 text-gray-300 ">Admin Name</label>
          <input
            type="text"
            placeholder="John Snow"
            className="w-full bg-[#191919] border border-[#2f2f2f] text-gray-300 px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>

        {/* --- Email --- */}
        <div className="mb-6">
          <label className="block mb-2 text-gray-300 ">Admin Email</label>
          <input
            type="email"
            placeholder="abc@gmail.com"
            className="w-full bg-[#191919] border border-[#2f2f2f] text-gray-300 px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>

        <div className="text-white mt-6">
      <h2 className="text-sm mb-3">Access Code</h2>

      <div className="flex items-center gap-4">

        {/* Code Box */}
        <div className="flex items-center justify-between 
                        w-36 px-4 py-3 bg-[#191919] 
                        border border-[#262626] rounded-md">
          <span className="text-lg">{code}</span>

          <FiCopy
            className="cursor-pointer text-gray-300 hover:text-white"
            onClick={copyCode}
            size={18}
          />
        </div>

        {/* Generate Button */}
        <button
          onClick={generateCode}
          className="px-8 py-3 bg-[#002D59] hover:bg-[#014a8f] 
                     rounded-md text-white transition"
        >
          Generate Access Code
        </button>

      </div>
    </div>


        {/* Save Button */}
        <button className="px-8 py-3 bg-[#002D59] text-white rounded-lg  transition mt-4">
          Save
        </button>
      </div>
    </div>
  );
}
