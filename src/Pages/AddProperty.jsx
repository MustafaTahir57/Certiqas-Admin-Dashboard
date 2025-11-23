import React from "react";
import DashboardLayout from "../compounents/DashboardLayout";
import upload from "../assets/Vector.svg";
import AddPropertyForm from "../compounents/AddPropertyForm";
export default function AddProperty() {
  return (
    <DashboardLayout>
      {/* Upload box */}
      <div
        className="border-2 bg-[#191919] border-dashed border-gray-600 p-10 rounded-xl flex flex-col items-center justify-center text-center"
        style={{ minHeight: "411px",padding:"0px 64px" }}
      >
        <div className="text-6xl mb-4">
          <img src={upload} alt="" />
        </div>
        <button className="px-6 py-2 mt-5 border border-gray-500 rounded-md hover:bg-gray-700 transition">
          Upload Image
        </button>
      </div>

      {/* Form */}
      <AddPropertyForm/>
    </DashboardLayout>
  );
}
