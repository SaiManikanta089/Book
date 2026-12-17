import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

export default function Navbar({ onOpenAuth, onOpenShare }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleShareClick = () => {
    setMobileOpen(false);
    onOpenShare();
  };

  const handleAuthClick = (mode) => {
    setMobileOpen(false);
    onOpenAuth(mode);
  };

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Logo />

        <nav aria-label="Primary navigation">
          <ul className="nav-links">
            <li>
              <a href="#home" className="nav-link">
                Home
              </a>
            </li>
            <li>
              <a href="#explore" className="nav-link">
                Explore Books
              </a>
            </li>
            <li>
              <button type="button" className="nav-link" onClick={onOpenShare}>
                Share a Book
              </button>
            </li>
          </ul>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() => onOpenAuth('login')}
          >
            Login
          </button>
          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={() => onOpenAuth('signup')}
          >
            Sign Up
          </button>
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div className={`mobile-drawer ${mobileOpen ? 'is-open' : ''}`}>
        <a href="#home" className="mobile-drawer__link" onClick={handleLinkClick}>
          Home
        </a>
        <a href="#explore" className="mobile-drawer__link" onClick={handleLinkClick}>
          Explore Books
        </a>
        <button type="button" className="mobile-drawer__link" onClick={handleShareClick}>
          Share a Book
        </button>
        <div className="mobile-drawer__actions">
          <button
            type="button"
            className="btn btn--secondary btn--full"
            onClick={() => handleAuthClick('login')}
          >
            Login
          </button>
          <button
            type="button"
            className="btn btn--primary btn--full"
            onClick={() => handleAuthClick('signup')}
          >
            Sign Up
          </button>
        </div>
      </div>
    </header>
  );
}
