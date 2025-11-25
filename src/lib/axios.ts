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

// Add request interceptor for debugging
instance.interceptors.request.use(
  (config) => {
    // Log the full URL being called (for debugging)
    if (process.env.NODE_ENV === "development") {
      console.log("API Request:", {
        method: config.method?.toUpperCase(),
        url: config.url,
        baseURL: config.baseURL,
        fullURL: `${config.baseURL}${config.url}`,
      });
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
    // Log CORS errors specifically
    if (error.code === "ERR_NETWORK" || error.message.includes("CORS")) {
      console.error("CORS Error - Backend may not be configured for CORS");
    }
    return Promise.reject(error);
  }
);

export default instance;
