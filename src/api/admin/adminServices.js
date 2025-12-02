import { BASE_URL } from "../../constants/Environment";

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

    if (!response?.ok) {
      const errData = await response?.json();
      throw new Error(errData?.message || "Failed to create admin");
    }

    const data = await response?.json();
    return data;
  } catch (err) {
    console.error("Error", err);
    throw err;
  }
};

export const getAllAdmins = async () => {
  const token = localStorage.getItem("token");
  try {
    const response = await fetch(`${BASE_URL}/admin`, {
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
    return data?.admins;
  } catch (err) {
    console.error("Error in getAllAdmins:", err);
    throw err;
  }
};

export const deleteAdmin = async (adminId) => {
  const token = localStorage.getItem("token");
  try {
    const res = await fetch(`${BASE_URL}/admin/delete/${adminId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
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
  const token = localStorage.getItem("token");
  try {
    const response = await fetch(`${BASE_URL}/admin/update/${adminId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ name, email, password }),
    });

    if (!response?.ok) {
      const errData = await response?.json();
      throw new Error(errData?.message || "Failed to update admin");
    }

    const data = await response?.json();
    return data;
  } catch (err) {
    console.error("Error", err);
    throw err;
  }
};
