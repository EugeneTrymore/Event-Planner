// Import React and navigation utilities from react-router-dom
import React from "react";
import { Navigate } from "react-router-dom";

// Import custom authentication context
import { useAuth } from "../context/AuthContext";

// Props:
// - children: component
const ProtectedRoute = ({ children }) => {
  // Destructure the user object from AuthContext
  const { user } = useAuth();

  // Conditional rendering
  return user ? children : <Navigate to="/" />;
};

// Export the ProtectedRoute component for use in routing
export default ProtectedRoute;
