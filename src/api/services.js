import { BASE_URL } from "../constants/Environment";

export const loginCall = async ({ email, password }) => {
  try {
    const response = await fetch(`${BASE_URL}/admin/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      const errData = await response.json();
      console.error(errData);
      throw new Error(errData?.message || "Login failed");
    }

    const data = await response.json();
    return data;
  } catch (err) {
    console.error("Error", err);
    throw err;
  }
};

export const createAdminCall = async ({ name, email, password }) => {
  const token = localStorage.getItem("token");
  try {
    const response = await fetch(`${BASE_URL}/admin/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ name, email, password }),
    });

    if (!response.ok) {
      const errData = await response.json();
      throw new Error(errData?.message || "Failed to create admin");
    }

    const data = await response.json();
    return data;
  } catch (err) {
    console.error("Error", err);
    throw err;
  }
};
