import axios from "axios";

// Ensure baseURL always ends with /api
const getBaseURL = () => {
  const envURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  // Remove trailing slash if present
  const cleanURL = envURL.replace(/\/$/, "");
  // Add /api if not already present
  return cleanURL.includes("/api") ? cleanURL : `${cleanURL}/api`;
};

const instance = axios.create({
  baseURL: getBaseURL(),
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add request interceptor to include auth token
instance.interceptors.request.use(
  (config) => {
    // Get token from localStorage
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("auth_token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
instance.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error);
  }
);

export default instance;
