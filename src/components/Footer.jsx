import { Mail, MapPin, Phone } from 'lucide-react';
import Logo from './Logo';

export default function Footer({ onOpenShare, onOpenAuth }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <Logo />
            <p className="footer__tagline">
              A collaborative book-sharing platform bringing neighborhood readers together through
              shared stories and sustainable shelves.
            </p>
          </div>

          <div>
            <h3 className="footer__heading">Explore</h3>
            <ul className="footer__list">
              <li>
                <a href="#home" className="footer__link">
                  Home
                </a>
              </li>
              <li>
                <a href="#explore" className="footer__link">
                  Explore Books
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="footer__link">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#benefits" className="footer__link">
                  Benefits
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Community</h3>
            <ul className="footer__list">
              <li>
                <button type="button" className="footer__link" onClick={onOpenShare}>
                  Share a Book
                </button>
              </li>
              <li>
                <button type="button" className="footer__link" onClick={() => onOpenAuth('signup')}>
                  Join BOOKBridge
                </button>
              </li>
              <li>
                <button type="button" className="footer__link" onClick={() => onOpenAuth('login')}>
                  Member Login
                </button>
              </li>
              <li>
                <a href="#explore" className="footer__link">
                  Reader Guidelines
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Contact</h3>
            <ul className="footer__list">
              <li className="footer__contact-item">
                <Mail size={16} style={{ flexShrink: 0, marginTop: 3 }} />
                <span>hello@bookbridge.example</span>
              </li>
              <li className="footer__contact-item">
                <Phone size={16} style={{ flexShrink: 0, marginTop: 3 }} />
                <span>+1 (555) 234-8910</span>
              </li>
              <li className="footer__contact-item">
                <MapPin size={16} style={{ flexShrink: 0, marginTop: 3 }} />
                <span>420 Reading Lane, Booktown, CA 94107</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>&copy; {new Date().getFullYear()} BOOKBridge. Built for community readers.</span>
          <span>Frontend Preview &middot; Sample catalog data</span>
        </div>
      </div>
    </footer>
  );
}
