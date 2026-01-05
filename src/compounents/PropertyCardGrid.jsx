import React, { useState, useEffect } from "react";
import { FiCopy } from "react-icons/fi";
import { RiVerifiedBadgeFill } from "react-icons/ri";
import CertiqasLogo from "../assets/certiqas white 2.svg";
import verifiedTag from "../assets/verifiedTag.svg";
import { getAllProperties } from "../api/property/propertyServices";
import toast from "react-hot-toast";
import Loader from "./Loader";
import { useRecoilValue } from "recoil";
import { authAtom } from "../state/authState";

export default function PropertyCardGrid() {
  const [properties, setProperties] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const auth = useRecoilValue(authAtom);

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      setIsLoading(true);
      const response = await getAllProperties(auth?.token, "approved");
      setProperties(response.properties || []);
    } catch (error) {
      toast.error(error.message || "Failed to load properties");
      setProperties([]);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <Loader name="Properties" />;
  }

  if (properties.length === 0) {
    return (
      <div className="flex justify-center items-center w-full">
        <div className="w-full max-w-6xl bg-[#191919] p-6 rounded-xl shadow-xl">
          <h1 className="text-xl mb-6 font-medium text-white">
            Properties List
          </h1>
          <div className="flex flex-col items-center justify-center py-16">
            <p className="text-gray-400 text-sm">No properties found</p>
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
            <div className="flex justify-between">
              <h2 className="font-semibold text-lg">{property.projectName}</h2>

              <span className="text-xs flex items-center bg-[#111111] text-green-400 px-3 py-1 rounded-sm border border-green-600/30">
                <img
                  src={verifiedTag}
                  alt="Certiqas"
                  className="h-5 w-auto mr-1"
                />
                <RiVerifiedBadgeFill className="mr-1" /> Verified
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
                {property.brokerCompany.join(" , ")}
              </p>
              <p className="flex gap-2 items-center">
                <span style={{ color: "#999999" }}>Transaction:</span>
                <span className="truncate max-w-[200px]">
                  {property.mintTransactionHash.slice(0, 10)}...
                  {property.mintTransactionHash.slice(-8)}
                </span>
                <FiCopy
                  className="opacity-60 cursor-pointer hover:opacity-100 transition-opacity"
                  onClick={() => {
                    navigator.clipboard.writeText(property.mintTransactionHash);
                    toast.success("Transaction hash copied!");
                  }}
                />
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
