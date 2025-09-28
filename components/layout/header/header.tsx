"use client";
import React from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { TbHexagonLetterFFilled } from "react-icons/tb";

const header = () => {
  return (
    <Navbar expand="lg" className="!sticky top-0 navbar-dark bg-dark z-10">
      <Container>
        <Navbar.Brand className="flex items-center !text-[#FF6500]" href="/">
          <TbHexagonLetterFFilled size={30} />
          akeStore
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="/favorites">Favorites</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default header;
