import React, { useState } from "react";
import { FiCopy } from "react-icons/fi";
import PropertyModal from "./PropertyModal";
import { RiVerifiedBadgeFill } from "react-icons/ri";

export default function PropertyCardGrid() {
   const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);

  const openModal = (property) => {
    setSelectedProperty(property);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedProperty(null);
    setIsModalOpen(false);
  };
  const properties = [
    {
      id: "PROP-6721",
      title: "Seaside Serenity Villa",
      owner: "0x77cE..ab54",
      ownership: "Freehold",
      type: "Apartment",
      visibility: "Show",
      city: "London",
      country: "UK",
      address: "5th Street, H#45",
      broker: "--",
      image:
        "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200",
      verified: true,
    },
    {
      id: "PROP-6721",
      title: "Seaside Serenity Villa",
      owner: "0x77cE..ab54",
      ownership: "Freehold",
      type: "Apartment",
      visibility: "Show",
      city: "London",
      country: "UK",
      address: "5th Street, H#45",
      broker: "John",
      image:
        "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200",
      verified: true,
    },
    {
      id: "PROP-6721",
      title: "Seaside Serenity Villa",
      owner: "0x77cE..ab54",
      ownership: "Freehold",
      type: "Apartment",
      visibility: "Show",
      city: "London",
      country: "UK",
      address: "5th Street, H#45",
      broker: "--",
      image:
        "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200",
      verified: true,
    },
    {
      id: "PROP-6721",
      title: "Seaside Serenity Villa",
      owner: "0x77cE..ab54",
      ownership: "Freehold",
      type: "Apartment",
      visibility: "Show",
      city: "London",
      country: "UK",
      address: "5th Street, H#45",
      broker: "John",
      image:
        "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200",
      verified: true,
    },
  ];

  return (
    <>
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-8 p-6">
        {properties.map((p, i) => (
          <div
            key={i}
            className="bg-[#0F0F0F] p-6 border border-[#1C1C1C] rounded-xl shadow-lg"
          >
            <img
              src={p.image}
              alt={p.title}
              className="w-full h-56 object-cover rounded-xl mb-3"
            />

            <div>
              <div className="flex justify-between">
                <h2 className="font-semibold text-lg">{p.title}</h2>

                {p.verified && (
                  <span className="text-xs flex items-center gap-1 bg-[#05C16833] text-green-400 px-3 py-1 rounded-sm border border-[#05C16833]">
                    
                    <RiVerifiedBadgeFill/> Verified
                  </span>
                )}
              </div>

              {/* Details */}
              <div className="mt-4  text-gray-300 space-y-1"  style={{fontSize:"16px"}}>
                <p><span style={{color:"#999999"}}>ID:</span>  {p.id}</p>
                <p className="flex gap-2 items-center">
                 <span style={{color:"#999999"}}>Owner:</span>  {p.owner} <FiCopy className="opacity-60 cursor-pointer" />
                </p>
                <p><span style={{color:"#999999"}}>Ownership:</span> {p.ownership}</p>
                <p><span style={{color:"#999999"}}>Type:</span> {p.type}</p>
                <p><span style={{color:"#999999"}}>Visibility:</span> {p.visibility}</p>
                <p><span style={{color:"#999999"}}>City:</span> {p.city}</p>
                <p><span style={{color:"#999999"}}>Broker:</span> {p.broker}</p>
              </div>

              {/* Open Modal Button */}
              <button
                onClick={() => openModal(p)}
                className="w-full bg-[#002D59] hover:bg-[#034B9D] mt-6 py-3 rounded-md"
              >
                {p.broker === "--" ? "Assign Broker" : "Change Broker"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      <PropertyModal
        isOpen={isModalOpen}
        onClose={closeModal}
        property={selectedProperty}
      />
    </>
  );
}