import React from "react";
import EventForm from "../components/EventForm";
import { useNavigate } from "react-router-dom";

const AddEvent = () => {
  const navigate = useNavigate();

  const handleFormSubmit = () => {
    alert("Event added successfully!");
    navigate("/dashboard");
  };

  return (
    <div className="container mt-5 pt-5">
      <h2 className="mb-4">Add Event</h2>
      <EventForm onSubmitComplete={handleFormSubmit} />
    </div>
  );
};

export default AddEvent;
