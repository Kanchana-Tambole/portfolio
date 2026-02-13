import { useState } from 'react';
import './Navbar.css';

// Resume PDF in public folder – opens in a new tab when clicked
const RESUME_PDF_URL = '/k-resume.pdf';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-container">
        <a
          href={RESUME_PDF_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="nav-btn nav-btn-resume"
        >
          Download Resume
        </a>
        <button
          type="button"
          className="nav-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span className="nav-menu-icon" />
          <span className="nav-menu-icon" />
          <span className="nav-menu-icon" />
        </button>
        <nav className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}>
          {NAV_LINKS.map(({ href, label }) => (
            <a key={href} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
