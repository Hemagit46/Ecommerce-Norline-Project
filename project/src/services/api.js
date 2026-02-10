const BASE_URL = "http://localhost:8080/api";

/* ================= HELPERS ================= */
async function readError(res) {
  // backend sometimes sends JSON error: { message: "..." }
  const text = await res.text().catch(() => "");
  try {
    const json = JSON.parse(text);
    return json?.message || text || `Request failed (${res.status})`;
  } catch {
    return text || `Request failed (${res.status})`;
  }
}

// ✅ ADDED: token header helper (used by protected APIs)
function authHeaders() {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

/* ================= AUTH ================= */
export async function loginApi(data) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error(await readError(res));
  }

  return res.json(); // LoginResponse JSON
}

export async function registerApi(data) {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error(await readError(res));
  }

  return res.text(); // "Account created!" or message string
}

export async function resetPasswordApi(data) {
  const res = await fetch(`${BASE_URL}/auth/reset-password`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error(await readError(res));
  }

  return res.text(); // "Password updated!"
}

/* ================= USERS (PROFILE) ================= */
export async function getUserProfileApi(username) {
  const token = localStorage.getItem("token");

  const res = await fetch(`${BASE_URL}/users/${encodeURIComponent(username)}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });

  if (!res.ok) {
    throw new Error(await readError(res));
  }
  return res.json();
}

export async function updateUserProfileApi(username, data) {
  const token = localStorage.getItem("token");

  const res = await fetch(`${BASE_URL}/users/${encodeURIComponent(username)}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error(await readError(res));
  }
  return res.json();
}

/* ================= PRODUCTS ================= */
export async function getProductsApi() {
  const res = await fetch(`${BASE_URL}/products`);
  if (!res.ok) throw new Error(await readError(res));
  return res.json();
}

export async function createProductApi(product) {
  const res = await fetch(`${BASE_URL}/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(), // ✅ ADDED
    },
    body: JSON.stringify(product),
  });
  if (!res.ok) throw new Error(await readError(res));
  return res.json();
}

export async function updateProductApi(id, product) {
  const res = await fetch(`${BASE_URL}/products/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(), // ✅ ADDED
    },
    body: JSON.stringify(product),
  });
  if (!res.ok) throw new Error(await readError(res));
  return res.json();
}

export async function deleteProductApi(id) {
  const res = await fetch(`${BASE_URL}/products/${id}`, {
    method: "DELETE",
    headers: {
      ...authHeaders(), // ✅ ADDED
    },
  });
  if (!res.ok) throw new Error(await readError(res));
  return true;
}

/* ================= ORDERS ================= */
export async function createOrderApi(order) {
  const res = await fetch(`${BASE_URL}/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(), // ✅ ADDED (if orders are protected)
    },
    body: JSON.stringify(order),
  });
  if (!res.ok) throw new Error(await readError(res));
  return res.json();
}

export async function getAllOrdersApi() {
  const res = await fetch(`${BASE_URL}/orders`, {
    headers: {
      ...authHeaders(), // ✅ ADDED (if orders are protected)
    },
  });
  if (!res.ok) throw new Error(await readError(res));
  return res.json();
}

export async function getOrdersByUserApi(username) {
  const res = await fetch(
    `${BASE_URL}/orders/user/${encodeURIComponent(username)}`,
    {
      headers: {
        ...authHeaders(), // ✅ ADDED (if orders are protected)
      },
    }
  );
  if (!res.ok) throw new Error(await readError(res));
  return res.json();
}

export async function updateOrderStatusApi(id, status) {
  const res = await fetch(`${BASE_URL}/orders/${id}/status`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(), // ✅ ADDED (if orders are protected)
    },
    body: JSON.stringify({ status }),
  });
  if (!res.ok) throw new Error(await readError(res));
  return res.json();
}
