import { BASE_URL } from "../../constants/Environment";

export const createProperty = async (formData, token) => {
  try {
  
    if (!token) {
      throw new Error("Authentication token not found");
    }
    const response = await fetch(`${BASE_URL}/properties/create-property`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData, // FormData is sent without Content-Type header
    });

    if (!response?.ok) {
      const errorData = await response?.json();
      throw new Error(errorData.message || "Failed to create property");
    }

    return await response?.json();
  } catch (error) {
    throw error;
  }
};

export const getAllProperties = async (token, status) => {
  try {
    if (!token) {
      throw new Error("Authentication token not found");
    }

    const response = await fetch(
      `${BASE_URL}/properties/all-property?status=${status}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response?.ok) {
      const errorData = await response?.json();
      throw new Error(errorData.message || "Failed to fetch properties");
    }

    return await response?.json();
  } catch (error) {
    throw error;
  }
};

export const mintProperty = async (token, propertyId, status) => {
  try {
    if (!token) {
      throw new Error("Authentication token not found");
    }

    const response = await fetch(
      `${BASE_URL}/properties/mint-property/${propertyId}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status : status }),
      }
    );

    if (!response?.ok) {
      const errorData = await response?.json();
      throw new Error(errorData.message || "Failed to mint property");
    }

    return await response?.json();
  } catch (error) {
    throw error;
  }
};
