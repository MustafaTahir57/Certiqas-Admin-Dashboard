import React, { useState } from "react";
import BrokerSelectionModal from "./BrokerSelectionModal";

export default function AddPropertyForm() {
  const [isBrokerModalOpen, setIsBrokerModalOpen] = useState(false);
  const [selectedBroker, setSelectedBroker] = useState(null);

  const handleBrokerSelect = (broker) => {
    setSelectedBroker(broker);
  };

  return (
    <div className="w-full text-white pt-6">

      {/* Upload Document Section */}
      <div className="bg-[#191919] flex justify-between items-center p-6 mb-5 
                      rounded border border-[#262626]">
        <p className="text-[#999]">
          Upload Necessary Property Documents (.docs, .pdf)
        </p>
        <button className="px-6 py-4 border border-[#703BF7] rounded-md 
                           hover:bg-[#703BF7] transition">
          Upload Documents
        </button>
      </div>

      {/* RERA Permit - Property ID - Developer Name */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* RERA Permit */}
        <div>
          <label className="block mb-2 text-sm">RERA Permit</label>
          <input
            type="text"
            placeholder="e.g., RERA-DXB-2024-00315"
            className="w-full bg-[#191919] border border-[#262626] 
                       px-4 py-3 rounded-md"
          />
        </div>

        {/* Property ID */}
        <div>
          <label className="block mb-2 text-sm">Property ID</label>
          <input
            type="text"
            placeholder="e.g., PROP-2024-000987"
            className="w-full bg-[#191919] border border-[#262626] 
                       px-4 py-3 rounded-md"
          />
        </div>

        {/* Developer Name */}
        <div>
          <label className="block mb-2 text-sm">Developer Name</label>
          <input
            type="text"
            placeholder="Enter Developer Name"
            className="w-full bg-[#191919] border border-[#262626] 
                       px-4 py-3 rounded-md"
          />
        </div>

      </div>

      {/* Project Name */}
      <div className="mt-6">
        <label className="block mb-2 text-sm">Project Name</label>
        <input
          type="text"
          placeholder="e.g., Dubai Creek Harbour 2320"
          className="w-full bg-[#191919] border border-[#262626] 
                     px-4 py-3 rounded-md"
        />
      </div>

      {/* Description */}
      <div className="mt-6">
        <label className="block mb-2 text-sm">Description</label>
        <textarea
          rows="4"
          placeholder="Enter your property description here.."
          className="w-full bg-[#191919] border border-[#262626] 
                     px-4 py-3 rounded-md"
        ></textarea>
      </div>

      {/* Location */}
      <div className="mt-6">
        <label className="block mb-2 text-sm">Location</label>
        <input
          type="text"
          placeholder="e.g., Dubai Creek, UK"
          className="w-full bg-[#191919] border border-[#262626] 
                     px-4 py-3 rounded-md"
        />
      </div>

      {/* Unit Type */}
      <div className="mt-6">
        <label className="block mb-2 text-sm">Unit Type</label>
        <input
          type="text"
          placeholder="e.g., 2 BHK Apartment No 51"
          className="w-full bg-[#191919] border border-[#262626] 
                     px-4 py-3 rounded-md"
        />
      </div>

      {/* Broker Company */}
      <div className="mt-6">
        <label className="block mb-2 text-sm">Broker Company</label>
        <input
          type="text"
          placeholder="Select Broker Company"
          value={selectedBroker ? selectedBroker.brokerName : ""}
          onClick={() => setIsBrokerModalOpen(true)}
          readOnly
          className="w-full bg-[#191919] border border-[#262626] 
                     px-4 py-3 rounded-md cursor-pointer"
        />
      </div>

      {/* Broker Selection Modal */}
      <BrokerSelectionModal
        isOpen={isBrokerModalOpen}
        onClose={() => setIsBrokerModalOpen(false)}
        onSelect={handleBrokerSelect}
      />

      {/* Mint Button */}
      <div className="flex justify-end mt-8">
        <button
          className="bg-[#03366F] px-8 py-3 rounded-md text-white 
                     hover:bg-blue-900 transition"
        >
          Mint NFT
        </button>
      </div>

    </div>
  );
}
