export default function ConfirmationModal({ isOpen, onClose, onConfirm, title, message, loading = false }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
      style={{ fontSize: "16px" }}
    >
      <div className="bg-black w-full max-w-md p-8 rounded-xl relative shadow-2xl border border-[#262626]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-white text-2xl hover:text-gray-300"
          disabled={loading}
        >
          ✖
        </button>

        {/* Title */}
        <h2 className="text-xl text-white font-semibold mb-4">
          {title}
        </h2>

        {/* Message */}
        <p className="text-gray-400 mb-8">
          {message}
        </p>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button
            onClick={onClose}
            className="flex-1 px-6 py-3 border border-[#2f2f2f] text-white rounded-lg hover:bg-[#191919] transition disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={loading}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 px-6 py-3 bg-[#AA2B2B] text-white rounded-lg hover:bg-[#8B2323] transition disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={loading}
          >
            {loading ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}
