
import { useState, useEffect } from "react";
import { createAdminCall, updateAdmin } from "../api/admin/adminServices";
import toast from "react-hot-toast";
import { useRecoilValue } from "recoil";
import { authAtom } from "../state/authState";

export default function AddAdminForm({ isOpen, onClose, adminToEdit, onAdminUpdated }) {
  if (!isOpen) return null;
  const auth = useRecoilValue(authAtom)

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    companyName: "",
    password: ""
  });
  const [isLoading, setIsLoading] = useState(false);
  const [emailError, setEmailError] = useState("");

  useEffect(() => {
    if (adminToEdit) {
      console.log("adminToEdit", adminToEdit)
      setFormData({
        name: adminToEdit.name || "",
        email: adminToEdit.email || "",
        companyName: adminToEdit.companyName || "",
        password: ""
      });
      setEmailError("");
    } else {
      setFormData({ name: "", email: "", companyName: "", password: "" });
      setEmailError("");
    }
  }, [adminToEdit]);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleEmailChange = (e) => {
    const email = e.target.value;
    setFormData({ ...formData, email });

    if (email && !validateEmail(email)) {
      setEmailError("Please enter a valid email address");
    } else {
      setEmailError("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || (auth?.role === "SuperAdmin" && !formData.companyName.trim())) {
      toast.error("Name , email and company are required");
      return;
    }

    if (!validateEmail(formData.email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    if (!adminToEdit && !formData.password.trim()) {
      toast.error("Password is required");
      return;
    }

    setIsLoading(true);
    try {

      if (auth?.role === "Developer") {
        formData.companyName = auth?.user?.companyName;
      }
      if (adminToEdit) {
        await updateAdmin(adminToEdit._id, formData, auth?.token);
        toast.success("Developer updated successfully");
        if (onAdminUpdated) onAdminUpdated();
      } else {
        console.log("formData", formData)
        await createAdminCall(formData, auth?.token);
        toast.success("Developer created successfully");
        onAdminUpdated();
      }
      setFormData({ name: "", email: "", companyName: "", password: "" });
      onClose();
    } catch (error) {
      toast.error(error.message || (adminToEdit ? "Failed to update admin" : "Failed to create admin"));
    } finally {
      setIsLoading(false);
    }
  };

  console.log("formaData", formData)
  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
      style={{ fontSize: "16px" }}
    >
      <div className="bg-black w-full max-w-5xl p-8 rounded-xl relative shadow-2xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-white text-2xl hover:text-gray-300"
        >
          ✖
        </button>

        <form onSubmit={handleSubmit}>

          <div className="mb-6">
            <label className="block mb-2 text-gray-300">Developer Name</label>
            <input
              type="text"
              placeholder="John Snow"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-[#191919] border border-[#2f2f2f] text-gray-300 px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div className="mb-6">
            <label className="block mb-2 text-gray-300">Developer Email</label>
            <input
              type="email"
              placeholder="abc@gmail.com"
              value={formData.email}
              onChange={handleEmailChange}
              className={`w-full bg-[#191919] border ${emailError ? 'border-red-500' : 'border-[#2f2f2f]'} text-gray-300 px-4 py-3 rounded-lg outline-none focus:ring-2 ${emailError ? 'focus:ring-red-500' : 'focus:ring-blue-600'}`}
            />
            {emailError && <p className="text-red-500 text-sm mt-1">{emailError}</p>}
          </div>

          <div className="mb-6">
            <label className="block mb-2 text-gray-300">Developer Company</label>
            <input
              type="name"
              placeholder="Company Name"
              disabled={auth?.role === "Developer"}
              value={
                auth?.role === "Developer"
                  ? auth?.user?.companyName
                  : formData.companyName
              }
              onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              className={`w-full bg-[#191919] border ${emailError ? 'border-red-500' : 'border-[#2f2f2f]'} text-gray-300 px-4 py-3 rounded-lg outline-none focus:ring-2 ${emailError ? 'focus:ring-red-500' : 'focus:ring-blue-600'}`}
            />
          </div>

          <div className="mb-6">
            <label className="block mb-2 text-gray-300">
              Password {adminToEdit && <span className="text-sm text-gray-500">(leave blank to keep current)</span>}
            </label>
            <input
              type="password"
              placeholder={adminToEdit ? "Leave blank to keep current password" : "Enter password"}
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full bg-[#191919] border border-[#2f2f2f] text-gray-300 px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="px-8 py-3 bg-[#002D59] text-white rounded-lg hover:bg-[#014a8f] transition mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (adminToEdit ? "Updating..." : "Creating...") : "Save"}
          </button>
        </form>
      </div>
    </div>
  );
}
