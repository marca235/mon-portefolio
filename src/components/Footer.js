import { FaEnvelope, FaWhatsapp, FaPhone, FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        <h3 className="footer-title">
          <span>Portfolio</span> Matrix
        </h3>

        <p className="footer-text">
          © {new Date().getFullYear()} Tous droits réservés
        </p>

        <div className="footer-icons">
          <a href="mailto:saintilma2003@gmail.com" className="footer-icon" target="_blank" rel="noopener noreferrer">
            <FaEnvelope />
          </a>
          <a href="https://wa.me/41733072" className="footer-icon" target="_blank" rel="noopener noreferrer">
            <FaWhatsapp />
          </a>
          <a href="tel:+50941733072" className="footer-icon">
            <FaPhone />
          </a>
          <a href="https://github.com/marca235" className="footer-icon" target="_blank" rel="noopener noreferrer">
            <FaGithub />
          </a>
          <a href="www.linkedin.com/in/saintilma-marc-richard-44b1793a4" className="footer-icon" target="_blank" rel="noopener noreferrer">
            <FaLinkedin />
          </a>
        </div>
      </div>
    </footer>
  );
}
