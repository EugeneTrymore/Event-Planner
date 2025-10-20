// Import React utilities for creating context and managing state
import React, { createContext, useState, useContext } from "react";

// Create the AuthContext
const AuthContext = createContext();

// Custom hook to access AuthContext 
export const useAuth = () => useContext(AuthContext);

// AuthProvider component wraps
export const AuthProvider = ({ children }) => {
  // Local state to store the currently logged-in user
  const [user, setUser] = useState(null);

  // Mock login function
  const login = (email, password) => {
    // Simple validation check
    if (email && password) {
      setUser({ email });
      return true;        // Indicate successful login
    }
    return false;         // Failed login
  };

  // Mock registration function
  const register = (data) => {
    console.log("Registered:", data);
    return true;          //Successful registration
  };

  // Logout function clears the user state
  const logout = () => setUser(null);

  // Provide the user state and auth functions to children components
  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
