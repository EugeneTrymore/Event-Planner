// Import React and Card component from React-Bootstrap
import React from "react";
import { Card } from "react-bootstrap";

// HelpSection component displays instructions for using the Event Planner app
const HelpSection = () => {
  return (
    <div className="row">
      {/* Center the card on the page using Bootstrap grid */}
      <div className="col-md-8 mx-auto">
        {/* Card container with shadow and padding */}
        <Card className="shadow-sm p-4">
          <Card.Body>
            {/*Heading */}
            <h4>How to Use Event Planner</h4>
            <hr /> 

            {/*Instructions list to create a account and login */}
            <ul>
              <li>
                <strong>Register:</strong> Create an account with your name, email, username, and password.
              </li>
              <li>
                <strong>Login:</strong> Use your credentials to sign in and access your Dashboard.
              </li>
              <li>
                <strong>Add Events:</strong> Go to the “Add Event” page to schedule new events with a title, date, time, description, and location.
              </li>
              <li>
                <strong>Edit or Delete:</strong> Use the buttons on each event card in your Dashboard to make changes or remove events.
              </li>
              <li>
                <strong>Help:</strong> This page (you're on it!) explains how to use the app step-by-step.
              </li>
            </ul>

            <p className="mt-3 text-muted">
             <em>Tip:</em> Your events are saved locally while you’re logged in. Log out when done.
            </p>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
};

// Export the component for use in other parts of the app
export default HelpSection;
