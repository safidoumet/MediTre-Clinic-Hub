import { useState } from 'react';
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { Button } from "react-bootstrap";
import "./Nav.css";
import { FaStethoscope, FaPhone } from "react-icons/fa";

const Navbars = () => {
  const [expanded, setExpanded] = useState(false);

  const handleNavClick = () => {
    setExpanded(false);
  };

  return (
    <Navbar expand="lg" sticky="top" className="navbar-custom" expanded={expanded} onToggle={setExpanded}>
      <Container>
        <Navbar.Brand href="#" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '24px', fontWeight: 'bold', color: '#1f2278' }}>
          <FaStethoscope size={40} /> MediTre
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#" onClick={handleNavClick} style={{ color: '#1f2278', fontWeight: '500' }}>Home</Nav.Link>

            <NavDropdown title="Pages" id="pages-dropdown">
              <NavDropdown.Item href="#about">About Us</NavDropdown.Item>
              <NavDropdown.Item href="#doctors">Our Team</NavDropdown.Item>
              <NavDropdown.Item href="#services">Services</NavDropdown.Item>
              <NavDropdown.Item href="#blog">Blog & News</NavDropdown.Item>
            </NavDropdown>

            <NavDropdown title="Services" id="services-dropdown">
              <NavDropdown.Item href="#services">All Services</NavDropdown.Item>
              <NavDropdown.Item href="#services">Cardiology</NavDropdown.Item>
              <NavDropdown.Item href="#services">Neurology</NavDropdown.Item>
              <NavDropdown.Item href="#services">Orthopedics</NavDropdown.Item>
            </NavDropdown>

            <Nav.Link href="#blog" onClick={handleNavClick} style={{ color: '#1f2278', fontWeight: '500' }}>Blog</Nav.Link>

            <Nav.Link href="#contact" onClick={handleNavClick} style={{ color: '#1f2278', fontWeight: '500' }}>Contact</Nav.Link>

            <Nav.Link style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#1f2278' }}>
              <FaPhone style={{ background: '#f9f9f1', padding: '8px', borderRadius: '4px', width: 'auto' }} />
              <span style={{ fontWeight: '600' }}>(+963) 997 987 219</span>
            </Nav.Link>

            <Button style={{ background: '#0284c7', border: 'none', marginLeft: '1rem' }}>Book Appointment</Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navbars;
