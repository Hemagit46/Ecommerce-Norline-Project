const API_URL = "http://localhost:9090/api";

export const registerUser = async (userData) => {
  const response = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  if (!response.ok) throw new Error("Registration failed");
  return await response.json();
};

export const loginUser = async (identifier, password) => {
  const response = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: identifier, password: password }),
  });
  if (!response.ok) throw new Error("Login failed");
  return await response.json();
};

export const getOrders = async (username) => {
  if (!username) return [];
  try {
    const response = await fetch(`${API_URL}/orders/${username}`);
    if (!response.ok) return [];
    return await response.json();
  } catch (error) {
    return [];
  }
};