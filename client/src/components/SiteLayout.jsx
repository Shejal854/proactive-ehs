import { Link, NavLink, useLocation } from 'react-router-dom';
import { services } from '../data/services.js';
import CallToAction from './CallToAction.jsx';

export default function SiteLayout({ children }) {
  const { pathname } = useLocation();

  return (
    <div className="site-shell">
      <header className={pathname === '/' ? 'home-header' : undefined}>
        <Link to="/"><img src="/logo.png" alt="Proactive EHS Solutions" /></Link>
        <nav>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About Us</NavLink>
          <div className="drop">
            <NavLink to="/services">Services ▾</NavLink>
            <div>
              {services.map(service => (
                <Link key={service.slug} to={`/${service.slug}`}>{service.name}</Link>
              ))}
              <Link to="/chemicals">Chemicals & Spare Parts</Link>
            </div>
          </div>
          <NavLink to="/industries">Industries</NavLink>
          <NavLink to="/approach">Our Approach</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
        <Link className="btn head" to="/contact">Request a consultation</Link>
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <CallToAction />
        <div className="footer-glass">
          <Link to="/" className="footer-wordmark">Proactive EHS Solutions</Link>
          <div className="footer-contact">
            <a href="tel:+919717379358">+91 97173 79358</a>
            <a href="mailto:vikash@proactiveehs.com">vikash@proactiveehs.com</a>
          </div>
          <p className="footer-copyright">© {new Date().getFullYear()} Proactive EHS Solutions</p>
        </div>
      </footer>
    </div>
  );
}
