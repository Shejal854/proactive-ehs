import PageBanner from '../components/PageBanner.jsx';

export default function ChemicalsPage() {
  return (
    <>
      <PageBanner title="Chemicals & Spare Parts" photo="environment">
        <p>Industrial chemicals, spare parts and maintenance materials for treatment plants and fire protection systems.</p>
      </PageBanner>
      <section className="chemical-section">
        <small>Supply support</small>
        <div className="chemical-grid">
          <article className="chemical-card">
            <span>01</span>
            <h2>Industrial chemicals</h2>
            <p>Chemical supply to support routine treatment-plant operations.</p>
          </article>
          <article className="chemical-card">
            <span>02</span>
            <h2>Treatment plant spares</h2>
            <p>Spare parts and maintenance materials for ETP, STP, UF and RO systems.</p>
          </article>
          <article className="chemical-card">
            <span>03</span>
            <h2>Fire system spares</h2>
            <p>Spare parts and maintenance materials for fire protection systems.</p>
          </article>
        </div>
      </section>
    </>
  );
}
