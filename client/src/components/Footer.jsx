import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from 'react-icons/fa'
import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <span className="footer-logo">&lt;Shrinath /&gt;</span>
            <p>Building things that matter.</p>
          </div>

          <div className="footer-socials">
            <a
              href="https://github.com/Shrinath0209"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/shrinath9"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href="mailto:shri02092005@gmail.com"
              className="footer-social-link"
              aria-label="Email"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>

        <div className="footer-divider" />

        <p className="footer-copyright">
          © {currentYear} Shrinath. Made with <FaHeart className="heart-icon" /> All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
