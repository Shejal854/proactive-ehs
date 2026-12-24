import { Link } from 'react-router-dom';

export default function CallToAction() {
  return (
    <div className="footer-cta">
      <h2>Let’s build a safer workplace.</h2>
      <Link className="btn" to="/contact">Request a consultation →</Link>
    </div>
  );
}
