import React, { useState } from "react";
import { useEvents } from "../context/EventContext";
import EventCard from "../components/EventCard";
import { Form, InputGroup } from "react-bootstrap";

const Dashboard = () => {
  const { events } = useEvents();
  const [searchTerm, setSearchTerm] = useState("");

  // Filter events by search term
  const filteredEvents = events.filter((event) =>
    event.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mt-5 pt-5">
      <h2 className="mb-4">My Events</h2>

      {/* Search Bar */}
      <InputGroup className="mb-4">
        <InputGroup.Text></InputGroup.Text>
        <Form.Control
          type="text"
          placeholder="Search events by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </InputGroup>

      {/* Event List */}
      {filteredEvents.length === 0 ? (
        <p className="text-muted">
          {events.length === 0
            ? "No events yet. Go to “Add Event” to create one."
            : "No matching events found."}
        </p>
      ) : (
        <div className="row">
          {filteredEvents.map((event, index) => (
            <div key={index} className="col-md-6 col-lg-4">
              <EventCard event={event} index={index} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
