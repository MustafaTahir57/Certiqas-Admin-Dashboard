import { useState, useEffect } from "react";
import { createBrokerCall, updateBrokerCall } from "../api/broker/brokerServices";
import toast from "react-hot-toast";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";
import "./phoneInput.css";
import { useRecoilValue } from "recoil";
import { authAtom } from "../state/authState";

export default function AddBrokerForm({ isOpen, onClose, onSuccess, brokerData = null }) {
  const [brokerName, setBrokerName] = useState("");
  const [brokerEmail, setBrokerEmail] = useState("");
  const [contactNo, setContactNo] = useState("");
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const auth = useRecoilValue(authAtom)

  const isEditMode = !!brokerData;

  useEffect(() => {
    if (brokerData) {
      setBrokerName(brokerData.brokerName || "");
      setBrokerEmail(brokerData.brokerEmail || "");
      setContactNo(brokerData.contactNo || "");
    } else {
      setBrokerName("");
      setBrokerEmail("");
      setContactNo("");
    }
    setEmailError("");
    setPhoneError("");
  }, [brokerData, isOpen]);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleEmailChange = (e) => {
    const email = e.target.value;
    setBrokerEmail(email);
    
    if (email && !validateEmail(email)) {
      setEmailError("Please enter a valid email address");
    } else {
      setEmailError("");
    }
  };

  const handlePhoneChange = (value) => {
    setContactNo(value || "");
    
    if (value && !isValidPhoneNumber(value)) {
      setPhoneError("Please enter a valid phone number");
    } else {
      setPhoneError("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!brokerName.trim() || !brokerEmail.trim() || !contactNo.trim()) {
      toast.error("All fields are required");
      return;
    }

    if (!validateEmail(brokerEmail)) {
      toast.error("Please enter a valid email address");
      return;
    }

    if (!isValidPhoneNumber(contactNo)) {
      toast.error("Please enter a valid phone number");
      return;
    }

    setLoading(true);
    try {
      if (isEditMode) {
        await updateBrokerCall(brokerData._id, { brokerName, brokerEmail, contactNo } , auth?.token);
        toast.success("Broker updated successfully");
      } else {
        await createBrokerCall({ brokerName, brokerEmail, contactNo }, auth?.token);
        toast.success("Broker created successfully");
      }
      setBrokerName("");
      setBrokerEmail("");
      setContactNo("");
      setEmailError("");
      setPhoneError("");
      onClose();
      if (onSuccess) onSuccess();
    } catch (err) {
      toast.error(err.message || `Failed to ${isEditMode ? 'update' : 'create'} broker`);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
      style={{ fontSize: "16px" }}
    >
      <div className="bg-black w-full max-w-5xl p-8 rounded-xl relative shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-white text-2xl hover:text-gray-300"
          disabled={loading}
        >
          ✖
        </button>

        {/* Form Title */}
        <h2 className="text-xl text-white font-semibold mb-6">
          {isEditMode ? "Edit Broker" : "Add New Broker"}
        </h2>

        <form onSubmit={handleSubmit}>
          {/* --- Broker Name --- */}
          <div className="mb-6">
            <label className="block mb-2 text-gray-300 ">Broker Name</label>
            <input
              type="text"
              placeholder="John Snow"
              value={brokerName}
              onChange={(e) => setBrokerName(e.target.value)}
              className="w-full bg-[#191919] border border-[#2f2f2f] text-gray-300 px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-600"
              disabled={loading}
            />
          </div>

          {/* --- Email --- */}
          <div className="mb-6">
            <label className="block mb-2 text-gray-300 ">Broker Email</label>
            <input
              type="email"
              placeholder="abc@gmail.com"
              value={brokerEmail}
              onChange={handleEmailChange}
              className={`w-full bg-[#191919] border ${emailError ? 'border-red-500' : 'border-[#2f2f2f]'} text-gray-300 px-4 py-3 rounded-lg outline-none focus:ring-2 ${emailError ? 'focus:ring-red-500' : 'focus:ring-blue-600'}`}
              disabled={loading}
            />
            {emailError && <p className="text-red-500 text-sm mt-1">{emailError}</p>}
          </div>

          {/* --- Contact --- */}
          <div className="mb-6">
            <label className="block mb-2 text-gray-300 ">Contact No</label>
            <PhoneInput
              international
              defaultCountry="PK"
              value={contactNo}
              onChange={handlePhoneChange}
              className={`w-full bg-[#191919] border ${phoneError ? 'border-red-500' : 'border-[#2f2f2f]'} text-gray-300 px-4 py-3 rounded-lg outline-none focus:ring-2 ${phoneError ? 'focus:ring-red-500' : 'focus:ring-blue-600'}`}
              disabled={loading}
              style={{
                backgroundColor: '#191919',
                color: '#d1d5db',
              }}
            />
            {phoneError && <p className="text-red-500 text-sm mt-1">{phoneError}</p>}
          </div>

          {/* Save Button */}
          <button 
            type="submit"
            className="px-8 py-3 bg-[#002D59] text-white rounded-lg hover:bg-[#00407d] transition disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={loading}
          >
            {loading ? "Saving..." : "Save"}
          </button>
        </form>
      </div>
    </div>
  );
}
