import React from "react";
import { Link } from "react-router-dom";
import { Navbar, Container, Nav } from "react-bootstrap";
import "./Header.css"; 

const Header = () => (
  <Navbar bg="white" expand="lg" className="shadow-sm">
    <Container>
      {/* Brand / Logo */}
      <Navbar.Brand as={Link} to="/" className="header-brand d-flex align-items-center">
        <img src="/V.png" alt="Chatify" width="200" height="70" className="me-2" />
        
      </Navbar.Brand>

      {/* Hamburger toggle for mobile */}
      <Navbar.Toggle aria-controls="basic-navbar-nav" />

      {/* Navbar links */}
      <Navbar.Collapse id="basic-navbar-nav">
        <Nav className="ms-auto">
          <Nav.Link as={Link} to="/">Home</Nav.Link>
          <Nav.Link as={Link} to="/about">About</Nav.Link>
          <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
          <Nav.Link as={Link} to="/videochat">VideoChat</Nav.Link>
          <Nav.Link as={Link} to="/textchat">TextChat</Nav.Link>
        </Nav>
      </Navbar.Collapse>
    </Container>
  </Navbar>
);

export default Header;
