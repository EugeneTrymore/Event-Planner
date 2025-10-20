// Import React utilities for creating context and managing state
import React, { createContext, useContext, useState } from "react";

// Create the EventContext
const EventContext = createContext();

// Custom hook to access EventContext easily
export const useEvents = () => useContext(EventContext);

// EventProvider component wraps 
export const EventProvider = ({ children }) => {
  // Local state to store all events
  const [events, setEvents] = useState([]);

  // Function to add a new event
  const addEvent = (event) => setEvents([...events, event]);

  // Function to update an existing event by index
  const updateEvent = (index, updatedEvent) => {
    const newEvents = [...events]; 
    newEvents[index] = updatedEvent; 
    setEvents(newEvents); // Update state
  };

  // Function to delete an event by index
  const deleteEvent = (index) =>
    setEvents(events.filter((_, i) => i !== index)); // Remove event at index

  // Provide events and functions to children components
  return (
    <EventContext.Provider
      value={{ events, addEvent, updateEvent, deleteEvent }}
    >
      {children}
    </EventContext.Provider>
  );
};
