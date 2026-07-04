// Import necessary functions and tools from React and other files
import { createContext, useContext, useState, useEffect } from "react";
import { login, logout, getDashboard } from "../services/api"; // backend API calls
import { toast } from "react-toastify"; // show popup messages

// Create a new context (like a global state box)
const AuthContext = createContext();

export function AuthProvider({ children }) {
  // States for authentication status, loading state, and username
  const [isAuthenticated, setIsAuthenticated] = useState(false); // true if user is logged in
  const [username, setUsername] = useState(null); // current logged-in username
  const [isLoading, setIsLoading] = useState(true); // true while checking login/session

  // 🔐 Handle user login
  const loginUser = async (data) => {
    setIsLoading(true); // start loading
    try {
      const res = await login(data); // call login API with email & password
      const token = res.data.access || res.data.token; // get the token from response

      // Save token in browser so we stay logged in even after refresh
      localStorage.setItem("access_token", token);

      // Now fetch user details from dashboard API using the saved token
      const userRes = await getDashboard();
      setUsername(userRes.data.user.username); // get and set username
      setIsAuthenticated(true); // login is successful
      toast.success("Login successful!");
    } catch (err) {
      // If login or dashboard fails
      localStorage.removeItem("access_token");
      setUsername(null);
      setIsAuthenticated(false);
      toast.error(err.response?.data?.detail || "Login failed");
    } finally {
      setIsLoading(false); // stop loading
    }
  };

  // 🚪 Handle logout
  const logoutUser = async () => {
    setIsLoading(true);
    try {
      await logout(); // call logout API
      localStorage.removeItem("access_token"); // remove token from browser
      setUsername(null);
      setIsAuthenticated(false); // user is logged out
      toast.success("Logged out");
    } catch (err) {
      toast.error("Logout failed");
    } finally {
      setIsLoading(false);
    }
  };

  // 🔍 Automatically check if user is already logged in when app loads
  useEffect(() => {
    const checkLogin = async () => {
      const token = localStorage.getItem("access_token"); // check if token is saved
      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        const res = await getDashboard(); // verify token by calling dashboard
        setUsername(res.data.user.username); // set username if token is valid
        setIsAuthenticated(true);
      } catch (err) {
        localStorage.removeItem("access_token"); // remove bad/expired token
        toast.error("Session expired");
      } finally {
        setIsLoading(false); // done checking
      }
    };

    checkLogin(); // run once on page load
  }, []);

  // Provide these auth values/functions to the whole app
  return (
    <AuthContext.Provider
      value={{ isAuthenticated, username, isLoading, loginUser, logoutUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// 🌍 Export a custom hook to access auth values from anywhere
export const useAuth = () => useContext(AuthContext);




























































/*import { createContext, useContext, useState, useEffect } from "react";
import { login, logout, getDashboard } from "../services/api";
import { toast } from "react-toastify";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [username, setUsername] = useState(null);

  const loginUser = async (data) => {
    setIsLoading(true);
    try {
      const response = await login(data);
      console.log("Login response:", response.data);
      const token = response.data.access || response.data.token;
      if (!token) {
        throw new Error("No token received in login response");
      }
      console.log("Storing token:", token.slice(0, 20) + "...");
      localStorage.setItem("access_token", token);

      const dashboardResponse = await getDashboard();
      console.log("Dashboard response:", dashboardResponse.data);
      if (!dashboardResponse.data.user?.username) {
        throw new Error("Dashboard response missing user.username");
      }
      setUsername(dashboardResponse.data.user.username); // Set as string
      setIsAuthenticated(true);
      toast.success("Login successful!");
    } catch (err) {
      console.error("Login error:", err.response?.data || err.message);
      localStorage.removeItem("access_token");
      setIsAuthenticated(false);
      setUsername(null);
      toast.error(err.response?.data?.detail || err.message || "Login failed");
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const logoutUser = async () => {
    setIsLoading(true);
    try {
      await logout();
      localStorage.removeItem("access_token");
      setIsAuthenticated(false);
      setUsername(null);
      toast.success("Logged out successfully");
    } catch (err) {
      console.error("Logout error:", err.response?.data);
      toast.error("Logout failed");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("access_token");
      console.log("Checking auth with token:", token ? `${token.slice(0, 20)}...` : "No token");
      if (token) {
        try {
          const response = await getDashboard();
          console.log("Dashboard response:", response.data);
          if (!response.data.user?.username) {
            throw new Error("Dashboard response missing user.username");
          }
          setUsername(response.data.user.username); // Set as string
          setIsAuthenticated(true);
        } catch (err) {
          console.error("Auth validation error:", err.response?.data);
          localStorage.removeItem("access_token");
          setIsAuthenticated(false);
          setUsername(null);
          toast.error(err.response?.data?.detail || "Session expired. Please log in again.");
        }
      }
      setIsLoading(false);
    };
    checkAuth();
  }, []);

  return (
    <AuthContext.Provider value={{ isAuthenticated, isLoading, username, loginUser, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);*/