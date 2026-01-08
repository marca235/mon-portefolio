import { useEffect, useState } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { FaLaptopCode } from "react-icons/fa";

export default function MyNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      // Détecter section active
      const sections = ["hero", "about", "skills", "projects", "contact"];
      const scrollPos = window.scrollY + 100; // offset
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Navbar
      expand="lg"
      fixed="top"
      className={`matrix-navbar ${scrolled ? "matrix-navbar-scrolled" : ""}`}
    >
      <Container>
        {/* LOGO */}
        <Navbar.Brand href="#hero" className="matrix-brand">
          <FaLaptopCode className="me-2 matrix-icon" />
          Saintilma Marc-Richard
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link
              href="#hero"
              className={activeSection === "hero" ? "active-link" : ""}
            >
              Home
            </Nav.Link>
            <Nav.Link
              href="#about"
              className={activeSection === "about" ? "active-link" : ""}
            >
              À propos
            </Nav.Link>
            <Nav.Link
              href="#skills"
              className={activeSection === "skills" ? "active-link" : ""}
            >
              Compétences
            </Nav.Link>
            <Nav.Link
              href="#projects"
              className={activeSection === "projects" ? "active-link" : ""}
            >
              Projets
            </Nav.Link>
            <Nav.Link
              href="#contact"
              className={activeSection === "contact" ? "active-link" : ""}
            >
              Contact
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
