// Import necessary modules from React and React-Bootstrap
import React, { useState } from "react";
import { Card, Button, Modal } from "react-bootstrap";

// Import the EventForm component 
import EventForm from "./EventForm";

// Import custom hook to manage events
import { useEvents } from "../context/EventContext";

// EventCard component accepts an event object and its index in the list
const EventCard = ({ event, index }) => {
  const { deleteEvent } = useEvents();

  // Local state to control the visibility of the edit modal
  const [showEdit, setShowEdit] = useState(false);

  // Function to handle deleting an event
  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this event?")) {
      deleteEvent(index);
    }
  };

  return (
    <>
      {/* Card to display event details */}
      <Card className="mb-3 shadow-sm">
        <Card.Body>
          {/* Event title */}
          <Card.Title>{event.title}</Card.Title>

          {/* Event date and time */}
          <Card.Subtitle className="mb-2 text-muted">
            {event.date} @ {event.time}
          </Card.Subtitle>

          {/*Location display */}
          {event.location && <p><strong>Location:</strong> {event.location}</p>}

          {/* Description display */}
          {event.description && <p>{event.description}</p>}

          {/* Action buttons: Edit and Delete */}
          <div className="d-flex justify-content-end gap-2">
            <Button 
              variant="outline-primary" 
              size="sm" 
              onClick={() => setShowEdit(true)} 
            >
              Edit
            </Button>
            <Button 
              variant="outline-danger" 
              size="sm" 
              onClick={handleDelete}
            >
              Delete
            </Button>
          </div>
        </Card.Body>
      </Card>

      
      <Modal 
        show={showEdit} // Controlled by local state
        onHide={() => setShowEdit(false)} 
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Edit Event</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {/* EventForm component for editing the event */}
          <EventForm
            initialData={{ ...event, index }} 
            onSubmitComplete={() => setShowEdit(false)} 
          />
        </Modal.Body>
      </Modal>
    </>
  );
};

// Export EventCard for use in other components
export default EventCard;
