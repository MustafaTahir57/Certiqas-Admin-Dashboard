import React, { useState } from "react";
import BrokerSelectionModal from "./BrokerSelectionModal";
import { createProperty } from "../api/property/propertyServices";
import toast from "react-hot-toast";
import Loader from "./Loader";
import { useRecoilValue } from "recoil";
import { authAtom } from "../state/authState";

export default function AddPropertyForm({ propertyImage, propertyDocument, setPropertyDocument, setPropertyImage  }) {
  const [isBrokerModalOpen, setIsBrokerModalOpen] = useState(false);
  const [selectedBrokers, setSelectedBrokers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const auth = useRecoilValue(authAtom);
  const [formData, setFormData] = useState({
    reraPermit: "",
    propertyId: "",
    developerName: "",
    projectName: "",
    location: "",
    unitType: "",
    description: "",
    bedrooms: "",
    bathrooms: "",
    areaSqFt: "",
  });

  const [errors, setErrors] = useState({});

  const handleBrokerSelect = (brokers) => {
    setSelectedBrokers(brokers);
    setErrors((prev) => ({ ...prev, brokerCompany: "" }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    const newErrors = {};

    // Auto-fill developerName for Developer or DeveloperAssistant
    if (auth?.role !== "SuperAdmin") {
      formData.developerName = auth?.user?.companyName || "";
    }

    // Now validate ONLY for SuperAdmin
    if (auth?.role === "SuperAdmin" && !formData.developerName.trim()) {
      newErrors.developerName = "Developer Name is required";
    }

    if (!propertyImage) newErrors.image = "Property image is required";
    // if (!propertyDocument) newErrors.file = "Property document is required";
    if (!formData.reraPermit.trim())
      newErrors.reraPermit = "RERA Permit is required";
    if (!formData.propertyId.trim())
      newErrors.propertyId = "Property ID is required";
    if (!formData.projectName.trim())
      newErrors.projectName = "Project Name is required";
    if (!formData.location.trim()) newErrors.location = "Location is required";
    if (!formData.unitType.trim()) newErrors.unitType = "Unit Type is required";
    if (selectedBrokers.length === 0)
      newErrors.brokerCompany = "At least one Broker Company is required";
    if (!formData.description.trim())
      newErrors.description = "Description is required";
    if (!formData.bedrooms.trim()) newErrors.bedrooms = "Bedrooms is required";
    if (!formData.bathrooms.trim())
      newErrors.bathrooms = "Bathrooms is required";
    if (!formData.areaSqFt.trim())
      newErrors.areaSqFt = "Area Sq Ft is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsLoading(true);
    try {
      const submitData = new FormData();
      submitData.append("image", propertyImage);
      submitData.append("file", propertyDocument);
      submitData.append("reraPermit", formData.reraPermit);
      submitData.append("propertyId", formData.propertyId);
      submitData.append(
        "developerName",
        formData.developerName || auth?.user?.companyName
      );
      submitData.append("projectName", formData.projectName);
      submitData.append("location", formData.location);
      submitData.append("unitType", formData.unitType);
      // Append multiple brokers correctly
      const brokerNames = selectedBrokers.map((b) => b.brokerName);
      brokerNames.forEach((name) => {
        submitData.append("brokerCompany", name);
      });

      submitData.append("description", formData.description);
      submitData.append("bedrooms", formData.bedrooms);
      submitData.append("bathrooms", formData.bathrooms);
      submitData.append("areaSqFt", formData.areaSqFt);

      await createProperty(submitData, auth?.token);
      toast.success("Property NFT created successfully!");

      // Reset form
      setFormData({
        reraPermit: "",
        propertyId: "",
        developerName: "",
        projectName: "",
        location: "",
        unitType: "",
        description: "",
        bedrooms: "",
        bathrooms: "",
        areaSqFt: "",
      });
      setPropertyDocument(null)
      setPropertyImage(null)
      setSelectedBrokers([]);
    } catch (error) {
      toast.error(error.message || "Failed to create property");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full text-white pt-6">
      {/* Upload Document Section */}
      <div
        className="bg-[#191919] flex justify-between items-center p-6 mb-5 
                      rounded border border-[#262626]"
      >
        <div>
          <p className="text-[#999]">
            Upload Legal Documents (Optional) (PDF/DOCX – e.g., floor plans,
            government approvals)
          </p>
          {propertyDocument && (
            <p className="text-[#05C168] text-sm mt-2">
              ✓ {propertyDocument.name}
            </p>
          )}
          {errors.file && (
            <p className="text-[#AA2B2B] text-sm mt-2">{errors.file}</p>
          )}
        </div>
        <button
          type="button"
          onClick={() => document.getElementById("documentInput").click()}
          className="padd border border-[#703BF7] rounded-md 
                     hover:bg-[#703BF7] transition"
        >
          Upload Documents
        </button>
      </div>

      {/* RERA Permit - Property ID - Developer Name */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* RERA Permit */}
        <div>
          <label className="block mb-2 text-sm">RERA Permit *</label>
          <input
            type="text"
            name="reraPermit"
            value={formData.reraPermit}
            onChange={handleInputChange}
            placeholder="e.g., RERA-DXB-2024-00315"
            className={`w-full bg-[#191919] border ${
              errors.reraPermit ? "border-[#AA2B2B]" : "border-[#262626]"
            } px-4 py-3 rounded-md`}
          />
          {errors.reraPermit && (
            <p className="text-[#AA2B2B] text-sm mt-1">{errors.reraPermit}</p>
          )}
        </div>

        {/* Property ID */}
        <div>
          <label className="block mb-2 text-sm">
            Property ID * (as per RERA Permit) *
          </label>
          <input
            type="text"
            name="propertyId"
            value={formData.propertyId}
            onChange={handleInputChange}
            placeholder="e.g., PROP-2024-000987"
            className={`w-full bg-[#191919] border ${
              errors.propertyId ? "border-[#AA2B2B]" : "border-[#262626]"
            } px-4 py-3 rounded-md`}
          />
          {errors.propertyId && (
            <p className="text-[#AA2B2B] text-sm mt-1">{errors.propertyId}</p>
          )}
        </div>

        {/* Developer Name */}
        <div>
          <label className="block mb-2 text-sm">Developer Name *</label>
          <input
            type="text"
            name="developerName"
            value={
              auth?.role === "SuperAdmin"
                ? formData.developerName
                : auth?.user?.companyName
            }
            disabled={!(auth?.role === "SuperAdmin")}
            onChange={handleInputChange}
            placeholder="Enter Developer Name"
            className={`w-full bg-[#191919] border ${
              errors.developerName ? "border-[#AA2B2B]" : "border-[#262626]"
            } px-4 py-3 rounded-md`}
          />

          {errors.developerName && (
            <p className="text-[#AA2B2B] text-sm mt-1">
              {errors.developerName}
            </p>
          )}
        </div>
      </div>

      {/* Project Name */}
      <div className="mt-6">
        <label className="block mb-2 text-sm">
          Project Name (as registered by the Developer) *
        </label>
        <input
          type="text"
          name="projectName"
          value={formData.projectName}
          onChange={handleInputChange}
          placeholder="e.g., Dubai Creek Harbour 2320"
          className={`w-full bg-[#191919] border ${
            errors.projectName ? "border-[#AA2B2B]" : "border-[#262626]"
          } px-4 py-3 rounded-md`}
        />
        {errors.projectName && (
          <p className="text-[#AA2B2B] text-sm mt-1">{errors.projectName}</p>
        )}
      </div>

      {/* Description */}
      <div className="mt-6">
        <label className="block mb-2 text-sm">Description *</label>
        <textarea
          rows="4"
          name="description"
          value={formData.description}
          onChange={handleInputChange}
          placeholder="Enter your property description here.."
          className={`w-full bg-[#191919] border ${
            errors.description ? "border-[#AA2B2B]" : "border-[#262626]"
          } px-4 py-3 rounded-md`}
        ></textarea>
        {errors.description && (
          <p className="text-[#AA2B2B] text-sm mt-1">{errors.description}</p>
        )}
      </div>

      {/* Location */}
      <div className="mt-6">
        <label className="block mb-2 text-sm">Location *</label>
        <input
          type="text"
          name="location"
          value={formData.location}
          onChange={handleInputChange}
          placeholder="e.g., Dubai Creek, UK"
          className={`w-full bg-[#191919] border ${
            errors.location ? "border-[#AA2B2B]" : "border-[#262626]"
          } px-4 py-3 rounded-md`}
        />
        {errors.location && (
          <p className="text-[#AA2B2B] text-sm mt-1">{errors.location}</p>
        )}
      </div>

      {/* Unit Type */}
      <div className="mt-6">
        <label className="block mb-2 text-sm">Unit Type *</label>
        <input
          type="text"
          name="unitType"
          value={formData.unitType}
          onChange={handleInputChange}
          placeholder="e.g., 2 BHK Apartment No 51"
          className={`w-full bg-[#191919] border ${
            errors.unitType ? "border-[#AA2B2B]" : "border-[#262626]"
          } px-4 py-3 rounded-md`}
        />
        {errors.unitType && (
          <p className="text-[#AA2B2B] text-sm mt-1">{errors.unitType}</p>
        )}
      </div>

      <div className="mt-6">
        <label className="block mb-2 text-sm">Unit Size (sq ft) *</label>
        <input
          type="number"
          name="areaSqFt"
          value={formData.areaSqFt}
          onChange={handleInputChange}
          placeholder="e.g., 123"
          className={`w-full bg-[#191919] border ${
            errors.areaSqFt ? "border-[#AA2B2B]" : "border-[#262626]"
          } px-4 py-3 rounded-md`}
        />
        {errors.areaSqFt && (
          <p className="text-[#AA2B2B] text-sm mt-1">{errors.areaSqFt}</p>
        )}
      </div>

      <div className="mt-6">
        <label className="block mb-2 text-sm">Bedrooms *</label>
        <input
          type="number"
          name="bedrooms"
          value={formData.bedrooms}
          onChange={handleInputChange}
          placeholder="e.g., 2"
          className={`w-full bg-[#191919] border ${
            errors.bedrooms ? "border-[#AA2B2B]" : "border-[#262626]"
          } px-4 py-3 rounded-md`}
        />
        {errors.bedrooms && (
          <p className="text-[#AA2B2B] text-sm mt-1">{errors.bedrooms}</p>
        )}
      </div>

      <div className="mt-6">
        <label className="block mb-2 text-sm">Bathrooms *</label>
        <input
          type="number"
          name="bathrooms"
          value={formData.bathrooms}
          onChange={handleInputChange}
          placeholder="e.g., 2"
          className={`w-full bg-[#191919] border ${
            errors.bathrooms ? "border-[#AA2B2B]" : "border-[#262626]"
          } px-4 py-3 rounded-md`}
        />
        {errors.bathrooms && (
          <p className="text-[#AA2B2B] text-sm mt-1">{errors.bathrooms}</p>
        )}
      </div>

      {/* Broker Company */}
      <div className="mt-6">
        <label className="block mb-2 text-sm">Broker Companies *</label>
        <div
          onClick={() => setIsBrokerModalOpen(true)}
          className={`w-full bg-[#191919] border ${
            errors.brokerCompany ? "border-[#AA2B2B]" : "border-[#262626]"
          } px-4 py-3 rounded-md cursor-pointer min-h-[48px]`}
        >
          {selectedBrokers.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {selectedBrokers.map((broker) => (
                <span
                  key={broker._id}
                  className="bg-[#703BF7] text-white px-3 py-1 rounded-full text-sm flex items-center gap-2"
                >
                  {broker.brokerName}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedBrokers(
                        selectedBrokers.filter((b) => b._id !== broker._id)
                      );
                    }}
                    className="hover:text-red-300"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          ) : (
            <span className="text-gray-400">Select Broker Companies</span>
          )}
        </div>
        {errors.brokerCompany && (
          <p className="text-[#AA2B2B] text-sm mt-1">{errors.brokerCompany}</p>
        )}
      </div>

      {/* Broker Selection Modal */}
      <BrokerSelectionModal
        isOpen={isBrokerModalOpen}
        onClose={() => setIsBrokerModalOpen(false)}
        onSelect={handleBrokerSelect}
        selectedBrokers={selectedBrokers}
      />

      {/* Mint Button */}
      <div className="flex justify-end mt-8">
        <button
          onClick={handleSubmit}
          disabled={isLoading}
          className={`bg-[#03366F] px-8 py-3 rounded-md text-white 
                     hover:bg-blue-900 transition flex items-center gap-2
                     ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Minting...
            </>
          ) : auth?.role === "SuperAdmin" ? (
            `Mint NFT`
          ) : (
            "Submit NFT"
          )}
        </button>
      </div>
    </div>
  );
}
