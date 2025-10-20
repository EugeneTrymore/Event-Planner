// Import necessary React hooks and React-Bootstrap components
import React, { useState, useEffect } from "react";
import { Form, Button, Card } from "react-bootstrap";

// Import custom hook for managing events from context
import { useEvents } from "../context/EventContext";

// EventForm component handles 
const EventForm = ({ initialData = null, onSubmitComplete }) => {
  const { addEvent, updateEvent } = useEvents();

  // Local state to manage form inputs
  const [formData, setFormData] = useState({
    title: "",
    date: "",
    time: "",
    location: "",
    description: "",
  });
  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  // Handle input changes and update local state
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title || !formData.date || !formData.time) {
      alert("Please fill in the required fields (Title, Date, and Time).");
      return;
    }

    // Determine if this is an edit or a new event
    if (initialData) {
      updateEvent(initialData.index, formData); 
    } else {
      addEvent(formData); 
    }

    // Call callback after submit, if provided
    if (onSubmitComplete) onSubmitComplete();

    // Reset form fields after submission
    setFormData({ title: "", date: "", time: "", location: "", description: "" });
  };

  return (
    <Card className="shadow-sm p-4">
      <Card.Body>
        <h4>{initialData ? "Edit Event" : "Add New Event"}</h4>

        {/* Form for event details */}
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Event Title *</Form.Label>
            <Form.Control
              type="text"
              name="title"
              placeholder="e.g. Birthday Party"
              value={formData.title}
              onChange={handleChange}
            />
          </Form.Group>

          {/* Event Date */}
          <Form.Group className="mb-3">
            <Form.Label>Date *</Form.Label>
            <Form.Control
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
            />
          </Form.Group>

          {/* Event Time */}
          <Form.Group className="mb-3">
            <Form.Label>Time *</Form.Label>
            <Form.Control
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Location</Form.Label>
            <Form.Control
              type="text"
              name="location"
              placeholder="e.g. Cape Town"
              value={formData.location}
              onChange={handleChange}
            />
          </Form.Group>

          {/* Event Description */}
          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              name="description"
              rows={3}
              placeholder="Add some details..."
              value={formData.description}
              onChange={handleChange}
            />
          </Form.Group>

          {/* Submit button with dynamic text */}
          <Button type="submit" variant="primary" className="w-100">
            {initialData ? "Save Changes" : "Add Event"}
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
};

// Export the component for use in other parts of the app
export default EventForm;
