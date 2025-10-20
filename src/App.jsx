import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AddEvent from "./pages/AddEvent";
import Help from "./pages/Help";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import { EventProvider } from "./context/EventContext";

function App() {
  return (
    <AuthProvider>
      <EventProvider>
        <Header />
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/dashboard"
            element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
          />
          <Route
            path="/add-event"
            element={<ProtectedRoute><AddEvent /></ProtectedRoute>}
          />
          <Route path="/help" element={<Help />} />
        </Routes>
      </EventProvider>
    </AuthProvider>
  );
}

export default App;
