import { createContext, useContext, useState, useEffect } from "react";
import { login } from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [username, setUsername] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // 🔄 On app load → restore auth state
  useEffect(() => {
    const token = localStorage.getItem("access_token");
    const storedUsername = localStorage.getItem("username");

    if (token && storedUsername) {
      setUsername(storedUsername);
    }
    setIsLoading(false);
  }, []);

  // 🔐 LOGIN FUNCTION (🔥 core fix here)
  const loginUser = async (data) => {
    try {
      const res = await login(data);
  
      localStorage.setItem("access_token", res.data.access);
      localStorage.setItem("refresh_token", res.data.refresh);
      localStorage.setItem("username", data.username);
  
      return res;
    } catch (err) {
      console.log("LOGIN ERROR:", err.response?.data);  // 🔥 ADD THIS
      throw err;
    }
  };

  // 🔓 LOGOUT FUNCTION
  const logoutUser = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("username");
    setUsername(null);
  };

  return (
    <AuthContext.Provider
      value={{
        username,
        isLoading,
        loginUser,
        logoutUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Hook
export const useAuth = () => useContext(AuthContext);