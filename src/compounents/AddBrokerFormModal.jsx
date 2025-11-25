import { useState } from "react";
import { createBrokerCall } from "../api/broker/brokerServices";
import toast from "react-hot-toast";

export default function AddBrokerForm({ isOpen, onClose, onSuccess }) {
  const [brokerName, setBrokerName] = useState("");
  const [brokerEmail, setBrokerEmail] = useState("");
  const [contactNo, setContactNo] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!brokerName.trim() || !brokerEmail.trim() || !contactNo.trim()) {
      toast.error("All fields are required");
      return;
    }

    setLoading(true);
    try {
      await createBrokerCall({ brokerName, brokerEmail, contactNo });
      toast.success("Broker created successfully");
      setBrokerName("");
      setBrokerEmail("");
      setContactNo("");
      onClose();
      if (onSuccess) onSuccess();
    } catch (err) {
      toast.error(err.message || "Failed to create broker");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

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
          disabled={loading}
        >
          ✖
        </button>

        {/* Form Title */}
        <h2 className="text-xl text-white font-semibold mb-6">
          Add New Broker
        </h2>

        <form onSubmit={handleSubmit}>
          {/* --- Broker Name --- */}
          <div className="mb-6">
            <label className="block mb-2 text-gray-300 ">Broker Name</label>
            <input
              type="text"
              placeholder="John Snow"
              value={brokerName}
              onChange={(e) => setBrokerName(e.target.value)}
              className="w-full bg-[#191919] border border-[#2f2f2f] text-gray-300 px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-600"
              disabled={loading}
            />
          </div>

          {/* --- Email --- */}
          <div className="mb-6">
            <label className="block mb-2 text-gray-300 ">Broker Email</label>
            <input
              type="email"
              placeholder="abc@gmail.com"
              value={brokerEmail}
              onChange={(e) => setBrokerEmail(e.target.value)}
              className="w-full bg-[#191919] border border-[#2f2f2f] text-gray-300 px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-600"
              disabled={loading}
            />
          </div>

          {/* --- Contact --- */}
          <div className="mb-6">
            <label className="block mb-2 text-gray-300 ">Contact No</label>
            <input
              type="text"
              placeholder="03001234567"
              value={contactNo}
              onChange={(e) => setContactNo(e.target.value)}
              className="w-full bg-[#191919] border border-[#2f2f2f] text-gray-300 px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-600"
              disabled={loading}
            />
          </div>

          {/* Save Button */}
          <button 
            type="submit"
            className="px-8 py-3 bg-[#002D59] text-white rounded-lg hover:bg-[#00407d] transition disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={loading}
          >
            {loading ? "Saving..." : "Save"}
          </button>
        </form>
      </div>
    </div>
  );
}
