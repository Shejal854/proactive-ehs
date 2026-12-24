import PageBanner from '../components/PageBanner.jsx';

export default function ChemicalsPage() {
  return (
    <>
      <PageBanner title="Supplier of" photo="environment">
        <p>Reliable supply support for treatment plants and workplace safety needs.</p>
      </PageBanner>
      <section className="chemical-section">
        <small>Products & equipment</small>
        <div className="chemical-grid supplier-grid">
          <article className="chemical-card">
            <img className="supplier-card-image" src="/images/supplier-treatment.jpg" alt="ETP, STP and RO treatment equipment" />
            <h2>ETP, STP, RO Chemicals &amp; Spares</h2>
            <p>Chemicals and spare parts for ETP, STP and RO treatment plants.</p>
          </article>
          <article className="chemical-card">
            <img className="supplier-card-image" src="/images/supplier-ppe.jpg" alt="Personal protective equipment" />
            <h2>Personal Protective Equipment (PPEs)</h2>
            <p>Personal protective equipment for workplace and operational safety.</p>
          </article>
          <article className="chemical-card">
            <img className="supplier-card-image" src="/images/supplier-emergency.jpg" alt="Safety and emergency equipment" />
            <h2>Safety &amp; Emergency Equipment</h2>
            <p>Equipment and supplies for safety preparedness and emergency response.</p>
          </article>
          <article className="chemical-card">
            <img className="supplier-card-image" src="/images/supplier-signage.jpg" alt="Safety signs and visual management" />
            <h2>Safety Signages &amp; Visualization Management</h2>
            <p>Safety signages and visual management materials for clear workplace communication.</p>
          </article>
        </div>
      </section>
    </>
  );
}
