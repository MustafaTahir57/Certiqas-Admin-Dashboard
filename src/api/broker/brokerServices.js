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

    if (!response.ok) {
      const errData = await response.json();
      throw new Error(errData?.message || "Failed to fetch admins");
    }

    const data = await response.json();
    return data;
  } catch (err) {
    console.error("Error in getAllAdmins:", err);
    throw err;
  }
};