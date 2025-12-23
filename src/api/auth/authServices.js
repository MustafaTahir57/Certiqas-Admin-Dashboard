import { BASE_URL } from "../../constants/Environment";

export const loginCall = async ({ email, password }) => {
  try {
    console.log("base url" , BASE_URL)
    const response = await fetch(`${BASE_URL}/admin/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (!response?.ok) {
      const errData = await response?.json();
      console.error(errData);
      throw new Error(errData?.message || "Login failed");
    }

    const data = await response?.json();
    return data;
  } catch (err) {
    console.log("error", err)
    console.error("Error", err);
    throw err;
  }
};



