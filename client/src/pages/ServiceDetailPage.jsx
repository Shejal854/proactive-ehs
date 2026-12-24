import PageBanner from '../components/PageBanner.jsx';
import { getServiceSections } from '../data/services.js';

export default function ServiceDetailPage({ service }) {
  const sections = getServiceSections(service);

  return (
    <>
      <PageBanner title={service.title} photo={service.image}>
        <p>{service.intro}</p>
      </PageBanner>
      <section className={`service-detail${service.slug === 'safety' ? ' safety-detail' : ''}`}>
        <small>{service.name}</small>
        <div className="service-topics">
        {sections.map((section, index) => (
          <article className="service-topic" key={service.sections[index]}>
            <h2>{section.title}</h2>
            <ul>{section.items.map(item => <li key={item}>{item.replace(/\.$/, '')}</li>)}</ul>
          </article>
        ))}
        </div>
      </section>
    </>
  );
}
