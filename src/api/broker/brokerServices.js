import { BASE_URL } from "../../constants/Environment";

export const getAllBrokers = async () => {
  const token = localStorage.getItem("token");
  try {
    const response = await fetch(`${BASE_URL}/broker/get-all`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response?.ok) {
      const errData = await response?.json();
      throw new Error(errData?.message || "Failed to fetch admins");
    }

    const data = await response?.json();
    return data;
  } catch (err) {
    console.error("Error in getAllAdmins:", err);
    throw err;
  }
};

export const createBrokerCall = async ({ brokerName, brokerEmail, contactNo }) => {
  const token = localStorage.getItem("token");
  try {
    const response = await fetch(`${BASE_URL}/broker/create`, {
      method: "post",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ brokerName, brokerEmail, contactNo }),
    });

    if (!response?.ok) {
      const errData = await response?.json();
      throw new Error(errData?.message || "Failed to create admin");
    }
    const data = await response?.json();
    return data;
  } catch (err) {
    console.error("Error in creating the Broker:", err)
    throw err;
  }

}

export const updateBrokerCall = async (brokerId, { brokerName, brokerEmail, contactNo }) => {
  const token = localStorage.getItem("token");
  try {
    const response = await fetch(`${BASE_URL}/broker/update/${brokerId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ brokerName, brokerEmail, contactNo }),
    });

    if (!response?.ok) {
      const errData = await response?.json();
      throw new Error(errData?.message || "Failed to update broker");
    }
    const data = await response?.json();
    return data;
  } catch (err) {
    console.error("Error in updating the Broker:", err)
    throw err;
  }
}

export const deleteBrokerCall = async (brokerId) => {
  const token = localStorage.getItem("token");
  try {
    const response = await fetch(`${BASE_URL}/broker/delete/${brokerId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response?.ok) {
      const errData = await response?.json();
      throw new Error(errData?.message || "Failed to delete broker");
    }
    const data = await response?.json();
    return data;
  } catch (err) {
    console.error("Error in deleting the Broker:", err)
    throw err;
  }
}