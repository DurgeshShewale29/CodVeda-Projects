const API_URL = "http://localhost:5000/api/auth";
const PROTECTED_URL = "http://localhost:5000/api/protected";

let accessToken = localStorage.getItem("accessToken") || null;

const setAccessToken = (token) => {
  accessToken = token;
  localStorage.setItem("accessToken", token);
};

const clearTokens = () => {
  accessToken = null;
  localStorage.removeItem("accessToken");
};

const refreshToken = async () => {
  try {
    const res = await fetch(`${API_URL}/refresh`, {
      method: "POST",
      credentials: "include",
    });
    const data = await res.json();
    if (!res.ok) {
      clearTokens();
      alert("Session expired. Please log in again.");
      return null;
    }
    setAccessToken(data.accessToken);
    return data.accessToken;
  } catch {
    clearTokens();
    alert("Session expired. Please log in again.");
    return null;
  }
};

const fetchWithAuth = async (url, options = {}) => {
  if (!accessToken) accessToken = localStorage.getItem("accessToken");
  options.headers = options.headers || {};
  options.headers["Authorization"] = `Bearer ${accessToken}`;
  options.credentials = "include";

  let res = await fetch(url, options);
  if (res.status === 401) {
    const newToken = await refreshToken();
    if (!newToken) throw new Error("Not authenticated");
    options.headers["Authorization"] = `Bearer ${newToken}`;
    res = await fetch(url, options);
  }
  return res.json();
};

document.getElementById("registerBtn").addEventListener("click", async () => {
  const name = document.getElementById("regName").value;
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;

  const res = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ name, email, password }),
  });
  const data = await res.json();
  if (res.ok) {
    setAccessToken(data.accessToken);
    alert("Registration successful!");
  } else {
    alert(data.message || "Error registering user");
  }
});

document.getElementById("loginBtn").addEventListener("click", async () => {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (res.ok) {
    setAccessToken(data.accessToken);
    alert("Login successful!");
  } else {
    alert(data.message || "Login failed");
  }
});

document.getElementById("checkBtn").addEventListener("click", async () => {
  try {
    const data = await fetchWithAuth(PROTECTED_URL);
    document.getElementById("protectedData").textContent =
      JSON.stringify(data, null, 2);
  } catch {
    document.getElementById("protectedData").textContent = "Not authenticated";
  }
});

document.getElementById("logoutBtn")?.addEventListener("click", async () => {
  await fetch(`${API_URL}/logout`, { method: "POST", credentials: "include" });
  clearTokens();
  alert("Logged out successfully");
});
