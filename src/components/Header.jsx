// Import React and necessary components from react-router-dom and react-bootstrap
import React from "react";
import { Link } from "react-router-dom"; // For client-side navigation
import { Navbar, Container, Nav } from "react-bootstrap"; // Bootstrap components

// Import custom authentication context
import { useAuth } from "../context/AuthContext";

// Header component displays the navigation bar at the top of the app
const Header = () => {
  const { user, logout } = useAuth();

  return (
    // Navbar component from React-Bootstrap
    <Navbar bg="dark" variant="dark" expand="lg" fixed="top">
      <Container>
        <Navbar.Brand as={Link} to="/">Event Planner</Navbar.Brand>
        <Navbar.Toggle />
        {/* Navbar collapse wraps the nav links */}
        <Navbar.Collapse>
          {user && (
            <Nav className="me-auto">
              {/* Navigation links using React Router's Link */}
              <Nav.Link as={Link} to="/dashboard">Dashboard</Nav.Link>
              <Nav.Link as={Link} to="/add-event">Add Event</Nav.Link>
              <Nav.Link as={Link} to="/help">Help</Nav.Link>

              {/* Logout button triggers logout function from context */}
              <Nav.Link onClick={logout}>Logout</Nav.Link>
            </Nav>
          )}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

// Export the Header component of the app
export default Header;
