import axios from "axios";

const apiBaseURL = import.meta.env.VITE_API_URL || "http://localhost:8080/api";
console.log("🔗 API Base URL:", apiBaseURL);

const api = axios.create({
  baseURL: apiBaseURL,
  withCredentials: true, // send cookies with req
  timeout: 10000, // 10 second timeout to prevent hanging
});

// Add request interceptor for better error messages
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === "ECONNABORTED") {
      error.message = "Request timeout - backend server may not be running";
    } else if (error.code === "ERR_NETWORK") {
      error.message = "Network error - unable to connect to backend server";
    } else if (!error.response) {
      error.message = "Unable to reach backend server. Make sure it's running.";
    }
    return Promise.reject(error);
  }
);

export default api;
