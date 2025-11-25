import { useState , useEffect } from "react";
import BrokersList from "../compounents/BrokersList";
import DashboardLayout from "../compounents/DashboardLayout";
import AddBrokerForm from "../compounents/AddBrokerFormModal";
import { getAllBrokers, deleteBrokerCall } from "../api/broker/brokerServices";
import toast from "react-hot-toast";

export default function BrokerManagement() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [brokers, setBrokers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBroker, setSelectedBroker] = useState(null);

  const fetchBrokers = async () => {
    setLoading(true);
    try {
      const data = await getAllBrokers();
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

  const handleDelete = async (brokerId) => {
    if (!window.confirm("Are you sure you want to delete this broker?")) {
      return;
    }
    
    try {
      await deleteBrokerCall(brokerId);
      toast.success("Broker deleted successfully");
      fetchBrokers();
    } catch (err) {
      toast.error(err.message || "Failed to delete broker");
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedBroker(null);
  };

  return (
    <DashboardLayout>
      {/* Top Button */}
      <div className="bg-[#191919] flex justify-between items-center rounded-md border border-[#262626] p-4 mb-5">
        <p style={{color:"#999999"}}>Add Brokers To Manage Your Property</p>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-6 py-3 bg-[#002D59] rounded-md hover:bg-[#00407d] transition"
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

      {/* Modal */}
      <AddBrokerForm
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSuccess={fetchBrokers}
        brokerData={selectedBroker}
      />
    </DashboardLayout>
  );
}
