import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080",
});

// Attach token automatically (safe even for signup)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
},
(error)=> Promise.reject(error)
);

export default api;