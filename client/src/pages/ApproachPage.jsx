import PageBanner from '../components/PageBanner.jsx';

export default function ApproachPage() {
  const steps = ['Identify hazards', 'Assess risks', 'Determine controls', 'Implement measures', 'Monitor effectiveness'];

  return (
    <>
      <PageBanner title="Our approach">
        <p>A structured way to identify hazards, control risk and keep improving.</p>
      </PageBanner>
      <section className="approach-content">
        <small className="approach-kicker">A practical, repeatable process</small>
        <ol className="approach-steps">
          {steps.map(step => <li key={step}>{step}</li>)}
        </ol>
        <p className="approach-note">
          Controls are prioritized by the hierarchy: elimination, substitution, engineering controls, administrative controls and personal protective equipment.
        </p>
      </section>
    </>
  );
}
