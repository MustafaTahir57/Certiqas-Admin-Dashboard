import { useState } from "react";
import BrokersList from "../compounents/BrokersList";
import DashboardLayout from "../compounents/DashboardLayout";
import AddAdminForm from "../compounents/AddAdminFormModal";
import AdminList from "../compounents/AdminList";
import ConfirmationModal from "../compounents/ConfirmationModal";
import { deleteAdmin } from "../api/admin/adminServices";
import toast from "react-hot-toast";

export default function AdminManagement() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [adminToEdit, setAdminToEdit] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [adminToDelete, setAdminToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleAddAdmin = () => {
    setAdminToEdit(null);
    setIsModalOpen(true);
  };

  const handleEditAdmin = (admin) => {
    setAdminToEdit(admin);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setAdminToEdit(null);
  };

  const handleAdminUpdated = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  const handleDelete = (adminId) => {
    setAdminToDelete(adminId);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!adminToDelete) return;
    
    setIsDeleting(true);
    try {
      await deleteAdmin(adminToDelete);
      toast.success("Admin deleted successfully");
      setRefreshTrigger(prev => prev + 1);
      setIsDeleteModalOpen(false);
      setAdminToDelete(null);
    } catch (err) {
      toast.error(err.message || "Failed to delete admin");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCancelDelete = () => {
    setIsDeleteModalOpen(false);
    setAdminToDelete(null);
  };

  return (
    <DashboardLayout>
      {/* Top Button */}
      <div className="bg-[#191919] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-3 rounded-md border border-[#262626] p-2 sm:p-4 mb-4 sm:mb-5 mx-2 sm:mx-0">
        <p className="text-xs sm:text-base" style={{color:"#999999"}}>Add Admin To Manage Your Property</p>
        <button
          onClick={handleAddAdmin}
          className="px-3 sm:px-6 py-1.5 sm:py-3 bg-[#002D59] rounded-md hover:bg-[#00407d] transition text-xs sm:text-base whitespace-nowrap w-full sm:w-auto"
        >
          Add Admin
        </button>
      </div>

      {/* Brokers Table */}
      <AdminList 
        onEdit={handleEditAdmin} 
        onDelete={handleDelete}
        refreshTrigger={refreshTrigger} 
      />

      {/* Add/Edit Admin Modal */}
      <AddAdminForm
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        adminToEdit={adminToEdit}
        onAdminUpdated={handleAdminUpdated}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={handleCancelDelete}
        onConfirm={confirmDelete}
        title="Delete Admin"
        message="Are you sure you want to delete this admin? This action cannot be undone."
        loading={isDeleting}
      />
    </DashboardLayout>
  );
}
