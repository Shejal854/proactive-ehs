import PageBanner from '../components/PageBanner.jsx';

const industries = [
  { name: 'Automotive manufacturing', image: '/images/industry-automotive.jpg' },
  { name: 'Engineering industries', image: '/images/industry-engineering.jpg' },
  { name: 'Electronics manufacturing', image: '/images/industry-electronics.jpg' },
  { name: 'Warehousing & Logistics', image: '/images/industry-logistics.jpg' }
];

export default function IndustriesPage() {
  return (
    <>
      <PageBanner title="Industries we serve">
        <p>Comprehensive EHS solutions across business sectors.</p>
      </PageBanner>
      <section className="industries-section">
        <div className="industries-grid">
          {industries.map(industry => (
            <article className="industry-card" key={industry.name}>
              <img src={industry.image} alt={`${industry.name} workplace`} loading="lazy" />
              <div><h2>{industry.name}</h2></div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
