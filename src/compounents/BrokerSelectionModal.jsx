import React, { useState, useEffect } from "react";
import { getAllBrokers } from "../api/broker/brokerServices";
import toast from "react-hot-toast";
import Loader from "./Loader";
import { useRecoilValue } from "recoil";
import { authAtom } from "../state/authState";

export default function BrokerSelectionModal({ isOpen, onClose, onSelect, selectedBrokers = [] }) {
  const [brokers, setBrokers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [tempSelected, setTempSelected] = useState([]);
  const auth = useRecoilValue(authAtom);

  useEffect(() => {
    if (isOpen) {
      fetchBrokers();
      setTempSelected(selectedBrokers);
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

  const toggleBroker = (broker) => {
    const isSelected = tempSelected.some(b => b._id === broker._id);
    if (isSelected) {
      setTempSelected(tempSelected.filter(b => b._id !== broker._id));
    } else {
      setTempSelected([...tempSelected, broker]);
    }
  };

  const handleConfirm = () => {
    onSelect(tempSelected);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-[#141414] border border-[#262626] rounded-lg w-full max-w-2xl max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-[#262626]">
          <h2 className="text-xl font-semibold text-white">
            Select Brokers ({tempSelected.length} selected)
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-2xl"
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(80vh-180px)]">
          {loading ? (
            <Loader />
          ) : brokers.length === 0 ? (
            <p className="text-gray-400 text-center py-8">No brokers available</p>
          ) : (
            <div className="space-y-3">
              {brokers.map((broker) => {
                const isSelected = tempSelected.some(b => b._id === broker._id);
                return (
                  <div
                    key={broker._id}
                    onClick={() => toggleBroker(broker)}
                    className={`bg-[#191919] border p-4 rounded-md cursor-pointer transition flex items-center gap-4 ${
                      isSelected ? "border-[#703BF7] bg-[#703BF7]/10" : "border-[#262626] hover:border-[#703BF7]"
                    }`}
                  >
                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                      isSelected ? "border-[#703BF7] bg-[#703BF7]" : "border-gray-500"
                    }`}>
                      {isSelected && <span className="text-white text-xs">✓</span>}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-medium mb-1">{broker.brokerName}</h3>
                      <p className="text-gray-400 text-sm">{broker.brokerEmail}</p>
                      <p className="text-gray-400 text-sm">{broker.contactNo}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-[#262626] flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-gray-500 rounded-md hover:bg-gray-700 transition text-white"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="px-6 py-2 bg-[#703BF7] rounded-md hover:bg-[#5a2ec7] transition text-white"
          >
            Confirm Selection
          </button>
        </div>
      </div>
    </div>
  );
}
