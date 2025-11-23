import { useState } from "react";
import BrokersList from "../compounents/BrokersList";
import DashboardLayout from "../compounents/DashboardLayout";
import AddAdminForm from "../compounents/AddAdminFormModal";
import AdminList from "../compounents/AdminList";

export default function AdminManagement() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <DashboardLayout>
      {/* Top Button */}
      <div className="bg-[#191919] flex justify-between items-center rounded-md border border-[#262626] p-4 mb-5">
        <p style={{color:"#999999"}}>Add Admin To Manage Your Property</p>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-6 py-3 bg-[#002D59] rounded-md hover:bg-[#00407d] transition"
        >
          Add Admin
        </button>
      </div>

      {/* Brokers Table */}
      <AdminList />

      {/* Modal */}
      <AddAdminForm
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </DashboardLayout>
  );
}
