import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const { register } = useAuth();
  const [data, setData] = useState({ name: "", email: "", username: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    register(data);
    navigate("/");
  };

  return (
    <div className="container mt-5 pt-5">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        {Object.keys(data).map((key) => (
          <input
            key={key}
            className="form-control mb-2"
            placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
            type={key === "password" ? "password" : "text"}
            value={data[key]}
            onChange={(e) => setData({ ...data, [key]: e.target.value })}
          />
        ))}
        <button className="btn btn-success w-100">Create Account</button>
      </form>
    </div>
  );
};

export default Register;
