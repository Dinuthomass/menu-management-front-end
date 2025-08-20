import React from 'react';
import { Container, Navbar, Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import logo from '../assets/images/logo.png';

function Header() {
  return (
    <Navbar className="bg-dark" expand="lg" variant="dark">
      <Container>
        <Navbar.Brand as={Link} to="/">
          <img
            alt=""
            src={logo}
            width="30"
            height="30"
            className="d-inline-block align-top"
          />{' '}
          DEEP NET SOFT
        </Navbar.Brand>
        <Nav className="ms-auto">
          <Nav.Link as={Link} to="/" className="text-light">Home</Nav.Link>
          <Nav.Link as={Link} to="/dashboard" className="text-light">Dashboard</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}

export default Header;
