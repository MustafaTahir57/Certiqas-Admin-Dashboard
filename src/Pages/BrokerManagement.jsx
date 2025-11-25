import { useState , useEffect } from "react";
import BrokersList from "../compounents/BrokersList";
import DashboardLayout from "../compounents/DashboardLayout";
import AddBrokerForm from "../compounents/AddBrokerFormModal";
import { getAllBrokers } from "../api/broker/brokerServices";

export default function BrokerManagement() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [brokers, setBrokers] = useState([]);
  const [loading, setLoading] = useState(true);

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
      <BrokersList brokers={brokers} loading={loading}/>

      {/* Modal */}
      <AddBrokerForm
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={fetchBrokers}
      />
    </DashboardLayout>
  );
}
