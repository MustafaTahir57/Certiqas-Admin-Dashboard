export default function AddBrokerForm({ isOpen, onClose }) {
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
        >
          ✖
        </button>

        {/* Form Title */}
        <h2 className="text-xl text-white font-semibold mb-6">
          Add New Broker
        </h2>

        {/* --- Broker Name --- */}
        <div className="mb-6">
          <label className="block mb-2 text-gray-300 ">Broker Name</label>
          <input
            type="text"
            placeholder="John Snow"
            className="w-full bg-[#191919] border border-[#2f2f2f] text-gray-300 px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>

        {/* --- Email --- */}
        <div className="mb-6">
          <label className="block mb-2 text-gray-300 ">Broker Email</label>
          <input
            type="email"
            placeholder="abc@gmail.com"
            className="w-full bg-[#191919] border border-[#2f2f2f] text-gray-300 px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>

        {/* --- Contact --- */}
        <div className="mb-6">
          <label className="block mb-2 text-gray-300 ">Contact No</label>
          <input
            type="text"
            placeholder="+91 678 8906"
            className="w-full bg-[#191919] border border-[#2f2f2f] text-gray-300 px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>

        {/* Save Button */}
        <button className="px-8 py-3 bg-[#002D59] text-white rounded-lg  transition">
          Save
        </button>
      </div>
    </div>
  );
}
