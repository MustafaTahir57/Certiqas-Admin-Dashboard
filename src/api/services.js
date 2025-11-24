import { BASE_URL } from "../constants/Environment";

const token = localStorage.getItem("token");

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

export const getAllAdmins = async () => {
  try {
    const response = await fetch(`${BASE_URL}/admin`, {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${token}`,   // send token
      }
    });

    if (!response.ok) {
      const errData = await response.json();
      throw new Error(errData?.message || "Failed to fetch admins");
    }

    const data = await response.json();
    return data?.admins; 
  } catch (err) {
    console.error("Error in getAllAdmins:", err);
    throw err;
  }
};

export const deleteAdmin = async (adminId) => {
  try {
    const res = await fetch(`${BASE_URL}/admin/delete/${adminId}`, {
      method: "DELETE",
      headers: {
        "Authorization": `Bearer ${token}`,
      },
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err?.message || "Failed to delete admin");
    }

    return await res.json();
  } catch (err) {
    console.error("Delete admin error:", err);
    throw err;
  }
};

export const updateAdmin = async (adminId, { name, email, password }) => {
  try {
    const response = await fetch(`${BASE_URL}/admin/update/${adminId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ name, email, password }),
    });

    if (!response.ok) {
      const errData = await response.json();
      throw new Error(errData?.message || "Failed to update admin");
    }

    const data = await response.json();
    return data;
  } catch (err) {
    console.error("Error", err);
    throw err;
  }
};


