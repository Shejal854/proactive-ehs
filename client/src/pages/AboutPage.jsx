import PageBanner from '../components/PageBanner.jsx';

export default function AboutPage() {
  const mission = [
    'Promote zero-harm workplace practices',
    'Prevent occupational injuries, illnesses and industrial incidents',
    'Support environmental protection and sustainable resource management',
    'Help organizations identify and fulfill legal obligations',
    'Strengthen emergency preparedness and resilience',
    'Develop employee awareness and safety competencies',
    'Support continuous improvement through audits, training and monitoring'
  ];

  return (
    <>
      <PageBanner title="Your trusted partner in EHS excellence and statutory compliance">
        <p>We are committed to creating safer workplaces, protecting the environment, preventing occupational incidents and helping organizations achieve regulatory compliance.</p>
      </PageBanner>
      <section className="two">
        <div>
          <h2>Our vision</h2>
          <p>To become a trusted professional partner in environmental sustainability, occupational safety, fire prevention and regulatory compliance by delivering practical, innovative and reliable EHS solutions.</p>
        </div>
        <div>
          <h2>Our mission</h2>
          <ul>{mission.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>
      <section className="values">
        <small>What guides us</small>
        <h2>Our core values</h2>
        <ul className="values-list">
          {['Safety', 'Integrity', 'Sustainability', 'Compliance', 'Accountability', 'Excellence'].map(value => (
            <li key={value}>{value}</li>
          ))}
        </ul>
      </section>
      <section className="leadership-section">
        <div className="leadership-heading">
          <small>Our team</small>
          <h2>Leadership</h2>
        </div>
        <div className="leadership-grid">
          <article className="leader-card">
            <span className="leader-initials" aria-hidden="true">VK</span>
            <div className="leader-info">
              <h3>Vikash Kumar</h3>
              <p className="leader-role">Chief Consultant</p>
              <a className="leader-phone" href="tel:+919717379358"><span>Phone</span>+91 97173 79358</a>
            </div>
          </article>
          <article className="leader-card">
            <span className="leader-initials" aria-hidden="true">MP</span>
            <div className="leader-info">
              <h3>Mahesh Prasad</h3>
              <p className="leader-role">Proprietor</p>
              <a className="leader-phone" href="tel:+917355657948"><span>Phone</span>+91 73556 57948</a>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
