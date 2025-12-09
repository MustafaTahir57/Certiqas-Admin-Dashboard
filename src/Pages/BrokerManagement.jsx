import { useState , useEffect } from "react";
import BrokersList from "../compounents/BrokersList";
import DashboardLayout from "../compounents/DashboardLayout";
import AddBrokerForm from "../compounents/AddBrokerFormModal";
import ConfirmationModal from "../compounents/ConfirmationModal";
import { getAllBrokers, deleteBrokerCall } from "../api/broker/brokerServices";
import toast from "react-hot-toast";
import { useRecoilValue } from "recoil";
import { authAtom } from "../state/authState";

export default function BrokerManagement() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [brokers, setBrokers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBroker, setSelectedBroker] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [brokerToDelete, setBrokerToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

    const auth = useRecoilValue(authAtom)

  const fetchBrokers = async () => {
    setLoading(true);
    try {
      const data = await getAllBrokers(auth?.token);
      setBrokers(data);
    } catch (err) {
      console.error("Failed to fetch brokers", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBrokers();
  }, []);

  const handleEdit = (broker) => {
    setSelectedBroker(broker);
    setIsModalOpen(true);
  };

  const handleDelete = (brokerId) => {
    setBrokerToDelete(brokerId);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!brokerToDelete) return;
    
    setIsDeleting(true);
    try {
      await deleteBrokerCall(brokerToDelete , auth?.token);
      toast.success("Broker deleted successfully");
      fetchBrokers();
      setIsDeleteModalOpen(false);
      setBrokerToDelete(null);
    } catch (err) {
      toast.error(err.message || "Failed to delete broker");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCancelDelete = () => {
    setIsDeleteModalOpen(false);
    setBrokerToDelete(null);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedBroker(null);
  };

  return (
    <DashboardLayout>
      {/* Top Button */}
      <div className="bg-[#191919] flex flex-col sm:flex-row justify-between items-start  sm:items-center gap-2 sm:gap-3 rounded-md border border-[#262626] p-2 sm:p-4 mb-4 sm:mb-5  sm:mx-0">
        <p className="text-xs sm:text-base" style={{color:"#999999"}}>Add Brokers To Manage Your Property</p>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-3 sm:px-6 py-1.5 sm:py-3 bg-[#002D59] rounded-md hover:bg-[#00407d] transition text-xs sm:text-base whitespace-nowrap w-full sm:w-auto"
        >
          Add Broker
        </button>
      </div>

      {/* Brokers Table */}
      <BrokersList 
        brokers={brokers} 
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Add/Edit Broker Modal */}
      <AddBrokerForm
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSuccess={fetchBrokers}
        brokerData={selectedBroker}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={handleCancelDelete}
        onConfirm={confirmDelete}
        title="Delete Broker"
        message="Are you sure you want to delete this broker? This action cannot be undone."
        loading={isDeleting}
      />
    </DashboardLayout>
  );
}
