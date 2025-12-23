import React, { useState, useEffect } from "react";
import { MdPending } from "react-icons/md";
import {
  getAllProperties,
  mintProperty,
} from "../api/property/propertyServices";
import toast from "react-hot-toast";
import Loader from "./Loader";
import { useRecoilValue } from "recoil";
import { authAtom } from "../state/authState";

export default function PendingPropertyCardGrid() {
  const [properties, setProperties] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [mintingId, setMintingId] = useState(null);
  const auth = useRecoilValue(authAtom);

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      setIsLoading(true);
      const response = await getAllProperties(auth?.token, "pending");
      setProperties(response.properties || []);
    } catch (error) {
      toast.error(error.message || "Failed to load properties");
      setProperties([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerify = async (propertyId, status) => {
    console.log("propertyId", propertyId);
    try {
      setMintingId(propertyId);
      await mintProperty(auth?.token, propertyId, status);
      toast.success(status === "approved" ? "Property Verified" : "Property Rejected");
      fetchProperties();
    } catch (error) {
      toast.error(error.message || `Failed to ${status === "approved" ? "verify" : "reject"} property`);
    } finally {
      setMintingId(null);
    }
  };

  if (isLoading) {
    return <Loader name="Pending Properties" />;
  }

  if (properties.length === 0) {
    return (
      <div className="flex justify-center items-center w-full">
        <div className="w-full max-w-6xl bg-[#191919] p-6 rounded-xl shadow-xl">
          <h1 className="text-xl mb-6 font-medium text-white">
            Pending Properties
          </h1>
          <div className="flex flex-col items-center justify-center py-16">
            <p className="text-gray-400 text-sm">No pending properties found</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-8 p-6">
      {properties.map((property) => (
        <div
          key={property._id}
          className="bg-[#0F0F0F] p-6 border border-[#1C1C1C] rounded-xl shadow-lg"
        >
          <img
            src={property.imageUrl}
            alt={property.projectName}
            className="w-full h-56 object-cover rounded-xl mb-3"
          />

          <div>
            <div className="flex justify-between items-start">
              <h2 className="font-semibold text-lg">{property.projectName}</h2>

              <span className="text-xs flex items-center gap-1 bg-[#FFA50033] text-orange-400 px-3 py-1 rounded-sm border border-[#FFA50033]">
                <MdPending /> Pending
              </span>
            </div>

            {/* Details */}
            <div
              className="mt-4 text-gray-300 space-y-1"
              style={{ fontSize: "16px" }}
            >
              <p>
                <span style={{ color: "#999999" }}>Property ID:</span>{" "}
                {property.propertyId}
              </p>
              <p>
                <span style={{ color: "#999999" }}>RERA Permit:</span>{" "}
                {property.reraPermit}
              </p>
              <p>
                <span style={{ color: "#999999" }}>Developer:</span>{" "}
                {property.developerName}
              </p>
              <p>
                <span style={{ color: "#999999" }}>Unit Type:</span>{" "}
                {property.unitType}
              </p>
              <p>
                <span style={{ color: "#999999" }}>Location:</span>{" "}
                {property.location}
              </p>
              <p>
                <span style={{ color: "#999999" }}>Broker:</span>{" "}
                {property.brokerCompany}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mt-8">
              <button
                className={`flex-1 bg-[#03366F] px-6 py-3 rounded-md text-white
                       hover:bg-blue-900 transition flex items-center justify-center gap-2
                       ${
                         mintingId === property._id
                           ? "opacity-50 cursor-not-allowed"
                           : ""
                       }`}
                onClick={() => handleVerify(property._id, "approved")}
                disabled={mintingId === property._id}
              >
                {mintingId === property._id ? "Verifying..." : "✓ Verify Now"}
              </button>

              <button
                className={`flex-1 bg-[#AA2B2B] px-6 py-3 rounded-md text-white
                       hover:bg-red-900 transition flex items-center justify-center gap-2
                       ${
                         mintingId === property._id
                           ? "opacity-50 cursor-not-allowed"
                           : ""
                       }`}
                onClick={() => handleVerify(property._id, "rejected")}
                disabled={mintingId === property._id}
              >
                {mintingId === property._id ? "Rejecting..." : "✕ Reject Now"}
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
