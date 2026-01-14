import axios from "axios";

const apiJSON = axios.create({
  baseURL: import.meta.env.VITE_ADMIN_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

apiJSON.interceptors.request.use((config) => {
  const token = localStorage.getItem("adminToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default apiJSON;
