import { Link } from 'react-router-dom';
import photos from '../photos.json';
import { services } from '../data/services.js';

export default function ServicesGrid() {
  return (
    <section className="services">
      <div className="intro">
        <h2><small>Our services</small>Integrated EHS solutions for a sustainable tomorrow</h2>
        <p>From water treatment to fire protection, with a focus on safety, compliance and operational excellence.</p>
      </div>
      <div className="cards">
        {services.map(service => (
          <Link key={service.slug} to={`/${service.slug}`}>
            <div
              className="photo"
              style={{ backgroundImage: `url(/images/${service.image}.jpg), url(${photos[service.image]})` }}
            />
            <h3>{service.name}</h3>
            <p>{service.summary}</p>
            <span aria-hidden="true">→</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
