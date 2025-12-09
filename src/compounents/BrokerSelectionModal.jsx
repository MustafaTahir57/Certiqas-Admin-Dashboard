import React, { useState, useEffect } from "react";
import { getAllBrokers } from "../api/broker/brokerServices";
import toast from "react-hot-toast";
import Loader from "./Loader";
import { useRecoilValue } from "recoil";
import { authAtom } from "../state/authState";

export default function BrokerSelectionModal({ isOpen, onClose, onSelect }) {
  const [brokers, setBrokers] = useState([]);
  const [loading, setLoading] = useState(false);
    const auth = useRecoilValue(authAtom)

    console.log("auth", auth)

  useEffect(() => {
    if (isOpen) {
      fetchBrokers();
    }
  }, [isOpen]);

  const fetchBrokers = async () => {
    setLoading(true);
    try {
      const data = await getAllBrokers(auth?.token);
      setBrokers(data);
    } catch (error) {
      toast.error("Failed to load brokers");
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (broker) => {
    onSelect(broker);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-[#141414] border border-[#262626] rounded-lg w-full max-w-2xl max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-[#262626]">
          <h2 className="text-xl font-semibold text-white">Select Broker</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-2xl"
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(80vh-120px)]">
          {loading ? (
            <Loader />
          ) : brokers.length === 0 ? (
            <p className="text-gray-400 text-center py-8">No brokers available</p>
          ) : (
            <div className="space-y-3">
              {brokers.map((broker) => (
                <div
                  key={broker._id}
                  onClick={() => handleSelect(broker)}
                  className="bg-[#191919] border border-[#262626] p-4 rounded-md cursor-pointer hover:border-[#703BF7] transition"
                >
                  <h3 className="text-white font-medium mb-1">{broker.brokerName}</h3>
                  <p className="text-gray-400 text-sm">{broker.brokerEmail}</p>
                  <p className="text-gray-400 text-sm">{broker.contactNo}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
