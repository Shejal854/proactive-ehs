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
          <details key={pathname} className="drop">
            <summary>Services <span className="drop-caret" aria-hidden="true" /></summary>
            <div>
              <Link to="/services">All Services</Link>
              {services.map(service => (
                <Link key={service.slug} to={`/${service.slug}`}>{service.name}</Link>
              ))}
              <Link to="/chemicals">Supplier of</Link>
            </div>
          </details>
          <NavLink to="/industries">Industries</NavLink>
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
            <address className="footer-address">Flat-A85, Sai Park Apartment, Sec-87, Faridabad, Haryana - 122505.</address>
          </div>
          <p className="footer-copyright">© {new Date().getFullYear()} Proactive EHS Solutions</p>
        </div>
      </footer>
    </div>
  );
}
