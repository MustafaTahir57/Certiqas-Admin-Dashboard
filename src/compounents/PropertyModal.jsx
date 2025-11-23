import React from "react";

export default function PropertyModal({ isOpen, onClose, property }) {
  if (!isOpen || !property) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
      <div
        className="bg-black w-full max-w-5xl p-8 rounded-xl shadow-xl relative grid"
        style={{ minHeight: "80vh" }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-white text-2xl hover:text-gray-300"
        >
          ✖
        </button>

        <h2 className="text-2xl font-semibold mb-6"></h2>

        {/* GRID CONTENT */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-gray-300">
          <div>
            <p className="text-gray-500">Property Title</p>
            <p>{property.title}</p>

            <p className="text-gray-500 mt-4">Description</p>
            <p>{property.description || "No description"}</p>

            <p className="text-gray-500 mt-4">City</p>
            <p>{property.city}</p>
          </div>

          <div>
            <p className="text-gray-500">Price</p>
            <p>{property.price || "$45,253.99"}</p>

            <p className="text-gray-500 mt-4">Country</p>
            <p>{property.country}</p>

            <p className="text-gray-500 mt-4">Property Type</p>
            <p>{property.type}</p>
          </div>

          <div>
            <p className="text-gray-500">Ownership Type</p>
            <p>{property.ownership}</p>

            <p className="text-gray-500 mt-4">Address</p>
            <p>{property.address}</p>

            <p className="text-gray-500 mt-4">Visibility</p>
            <p>{property.visibility}</p>
          </div>
        </div>

        {/* Broker dropdown */}
        <div className="mt-8  ">
          <p className="text-gray-500 mb-2">Broker</p>
          <div className="flex justify-between ">
            <select className="w-full max-w-sm bg-[#0F0F0F] border border-gray-700 p-3 rounded-lg">
              <option>Select Broker</option>
              <option>John</option>
              <option>David</option>
            </select>
            <button className="bg-[#002D59] px-6 py-2 rounded-md ">Save</button>
          </div>
        </div>

        <div className="flex justify-end mt-6"></div>
      </div>
    </div>
  );
}
