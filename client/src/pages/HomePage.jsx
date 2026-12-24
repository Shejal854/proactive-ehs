import { Link } from 'react-router-dom';
import ServicesGrid from '../components/ServicesGrid.jsx';

export default function HomePage() {
  const heroBackground = 'url(/images/hero-refinery.jpg)';

  return (
    <>
      <section className="hero" style={{ backgroundImage: heroBackground }}>
        <div className="hero-content">
          <small className="hero-eyebrow">Proactive EHS Solutions</small>
          <h1>Complete EHS and industrial support solutions. <em>One trusted partner.</em></h1>
          <p>We help businesses maintain safer workplaces, manage environmental responsibilities and keep critical systems operating efficiently.</p>
          <div className="hero-actions">
            <Link className="btn" to="/services">Explore our services →</Link>
            <Link className="text" to="/about">About us</Link>
          </div>
        </div>
      </section>
      <section className="strip">
        <div className="strip-glass">
          {[
            ['Safety first', 'Prevent incidents and protect your people'],
            ['Compliance', 'Identify and meet legal obligations'],
            ['Sustainability', 'Responsible environmental management']
          ].map(([title, description]) => (
            <div key={title}><h3>{title}</h3><p>{description}</p></div>
          ))}
        </div>
      </section>
      <ServicesGrid />
    </>
  );
}
