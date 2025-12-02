import React, { useState } from "react";
import { FiEye, FiChevronDown } from "react-icons/fi";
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

      {/* Property Title - Price - Ownership */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Property Title */}
        <div>
          <label className="block mb-2 text-sm">Property Title</label>
          <input
            type="text"
            placeholder="Enter Property Title"
            className="w-full bg-[#191919] border border-[#262626] 
                       px-4 py-3 rounded-md"
          />
        </div>

        {/* Price */}
        <div>
          <label className="block mb-2 text-sm">Price</label>
          <input
            type="text"
            placeholder="Enter Amount"
            className="w-full bg-[#191919] border border-[#262626] 
                       px-4 py-3 rounded-md"
          />
        </div>

        {/* Ownership Type (Custom Select) */}
        <div>
          <label className="block mb-2 text-sm">Ownership Type</label>

          <div className="relative">
            <select
              className="w-full bg-[#191919] border border-[#262626] 
                         px-4 py-3 rounded-md appearance-none text-white"
            >
              <option>Freehold</option>
              <option>Leasehold</option>
            </select>

            <FiChevronDown
              className="absolute right-4 top-1/2 -translate-y-1/2 
                         text-gray-400 pointer-events-none"
              size={20}
            />
          </div>
        </div>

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

      {/* City - Country - Address */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">

        <div>
          <label className="block mb-2 text-sm">City</label>
          <input
            type="text"
            placeholder="Enter City"
            className="w-full bg-[#191919] border border-[#262626] 
                       px-4 py-3 rounded-md"
          />
        </div>

        <div>
          <label className="block mb-2 text-sm">Country</label>
          <input
            type="text"
            placeholder="Enter Country"
            className="w-full bg-[#191919] border border-[#262626] 
                       px-4 py-3 rounded-md"
          />
        </div>

        <div>
          <label className="block mb-2 text-sm">Address</label>
          <input
            type="text"
            placeholder="Enter Complete Address"
            className="w-full bg-[#191919] border border-[#262626] 
                       px-4 py-3 rounded-md"
          />
        </div>

      </div>

      {/* Area Size - Property Type - Visibility */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">

        {/* Area Size with Eye Icon */}
        <div>
          <label className="block mb-2 text-sm">Area Size</label>
          <div className="relative">
            <input
              type="text"
              placeholder="Enter Area Size"
              className="w-full bg-[#191919] border border-[#262626] 
                         px-4 py-3 rounded-md pr-10"
            />
            <FiEye
              className="absolute right-3 top-1/2 -translate-y-1/2 
                         text-lg opacity-70 cursor-pointer"
            />
          </div>
        </div>

        {/* Property Type */}
        <div>
          <label className="block mb-2 text-sm">Property Type</label>
          <div className="relative">
            <select
              className="w-full bg-[#191919] border border-[#262626] 
                         px-4 py-3 rounded-md appearance-none"
            >
              <option>Apartment</option>
              <option>Villa</option>
              <option>Studio</option>
            </select>
            <FiChevronDown
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
              size={20}
            />
          </div>
        </div>

        {/* Visibility */}
        <div>
          <label className="block mb-2 text-sm">Visibility</label>
          <div className="relative">
            <select
              className="w-full bg-[#191919] border border-[#262626] 
                         px-4 py-3 rounded-md appearance-none"
            >
              <option>Show</option>
              <option>Hide</option>
            </select>
            <FiChevronDown
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
              size={20}
            />
          </div>
        </div>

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
