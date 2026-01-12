import React, { useState } from "react";
import DashboardLayout from "../compounents/DashboardLayout";
import upload from "../assets/Vector.svg";
import AddPropertyForm from "../compounents/AddPropertyForm";
import toast from "react-hot-toast";

export default function AddProperty() {
  const [propertyImage, setPropertyImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [propertyDocument, setPropertyDocument] = useState(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        toast.error("Please select a valid image file (PNG/JPG)");
        return;
      }
      setPropertyImage(file);
      setImagePreview(URL.createObjectURL(file));
      toast.success("Image uploaded successfully");
    }
  };

  const handleDocumentUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const validTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ];
      if (!validTypes.includes(file.type)) {
        toast.error("Please select a valid document file (PDF/DOCX)");
        return;
      }
      setPropertyDocument(file);
    }
  };

  return (
    <DashboardLayout>
      {/* Hidden file inputs */}
      <input
        type="file"
        id="imageInput"
        accept="image/png,image/jpeg,image/jpg"
        onChange={handleImageUpload}
        className="hidden"
      />
      <input
        type="file"
        id="documentInput"
        accept=".pdf,.doc,.docx"
        onChange={handleDocumentUpload}
        className="hidden"
      />

      {/* Upload box */}
      <div
        className="border-2 bg-[#191919] border-dashed border-gray-600 p-10 rounded-xl flex flex-col items-center justify-center text-center overflow-hidden"
        style={{ minHeight: "411px", padding: "0px 64px" }}
      >
        {imagePreview ? (
          <div className="relative w-full h-full flex flex-col items-center">
            <img
              src={imagePreview}
              alt="Property preview"
              className="max-h-72 max-w-full object-contain rounded-lg mb-4"
            />
            <p className="text-[#05C168] text-sm mb-2">✓ {propertyImage?.name}</p>
            <button
              onClick={() => document.getElementById("imageInput").click()}
              className="px-6 py-2 border border-gray-500 rounded-md hover:bg-gray-700 transition"
            >
              Change Image
            </button>
          </div>
        ) : (
          <>
            <div className="text-6xl mb-4">
              <img src={upload} alt="" />
            </div>
            <button
              onClick={() => document.getElementById("imageInput").click()}
              className="px-6 py-2 mt-5 border border-gray-500 rounded-md hover:bg-gray-700 transition"
            >
              Upload Property Images
            </button>
          </>
        )}
        </div>

      {/* Form */}
      <AddPropertyForm
        propertyImage={propertyImage}
        propertyDocument={propertyDocument}
        setPropertyImage={setPropertyImage} // pass the setter
        setPropertyDocument={setPropertyDocument}
      />
    </DashboardLayout>
  );
}
