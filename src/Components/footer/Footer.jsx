import { BsTwitter, BsInstagram, BsGithub, BsLinkedin } from "react-icons/bs";
import "./footer.css";

const Footer = () => {
  return (
    <footer>
      <div className="footer__logo">PIYUSH</div>

      <ul className="permalinks">
        <li>
          <a href="#">Home</a>
        </li>
        <li>
          <a href="#about">About</a>
        </li>
        <li>
          <a href="#skills">Skills</a>
        </li>
        <li>
          <a href="#experience">Experience</a>
        </li>
        <li>
          <a href="#portfolio">Portfolio</a>
        </li>
        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>

      <div className="footer_socials">
        <a
          href="https://instagram.com/piyush.pamnani"
          target="_blank"
          rel="noreferrer"
          aria-label="Piyush Pamnani on Instagram"
        >
          <BsInstagram aria-hidden="true" />
        </a>
        <a
          href="https://github.com/PiyushPamnani"
          target="_blank"
          rel="noreferrer"
          aria-label="Piyush Pamnani on GitHub"
        >
          <BsGithub aria-hidden="true" />
        </a>
        <a
          href="https://www.linkedin.com/in/piyushpamnani2001"
          target="_blank"
          rel="noreferrer"
          aria-label="Piyush Pamnani on LinkedIn"
        >
          <BsLinkedin aria-hidden="true" />
        </a>
        <a
          href="https://twitter.com/Piyush2P"
          target="_blank"
          rel="noreferrer"
          aria-label="Piyush Pamnani on X (Twitter)"
        >
          <BsTwitter aria-hidden="true" />
        </a>
      </div>

      <div className="footer_copyright">
        <small>&copy; Piyush Pamnani | All Rights Reserved | 2026</small>
      </div>
    </footer>
  );
};

export default Footer;
