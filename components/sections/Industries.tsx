const INDUSTRIES = [
  {
    name: 'Fintech',
    blurb: 'Trading apps, advisory platforms, payment flows.',
    examples: 'ChainShots, MyBiniyog',
  },
  {
    name: 'Real Estate',
    blurb: 'Listings, virtual tours, agent + buyer portals.',
    examples: 'Rivali Park, Serene Homes',
  },
  {
    name: 'E-commerce & Retail',
    blurb: 'Catalogues, checkout, inventory, returns.',
    examples: 'RMPD Jewellers',
  },
  {
    name: 'News & Media',
    blurb: 'Editorial workflows, personalised feeds, PWAs.',
    examples: 'News & Media Platform',
  },
  {
    name: 'Manufacturing & ERP',
    blurb: 'Internal tools, dashboards, ops automation.',
    examples: 'Envirofluent ERP',
  },
  {
    name: 'Jobs & AI',
    blurb: 'Aggregators, smart filters, recommendation engines.',
    examples: 'PuneAIJobs',
  },
  {
    name: 'Healthcare',
    blurb: 'Patient booking, clinic management, telehealth.',
    examples: 'On request',
  },
  {
    name: 'Education',
    blurb: 'Course platforms, LMS, certification flows.',
    examples: 'On request',
  },
];

export function Industries() {
  return (
    <section id="industries" className="v3-section v3-chalk v3-in">
      <div className="v3-wrap">
        <div className="v3-head">
          <div className="v3-label">Industries we serve</div>
          <h2 className="v3-h2">
            Eight industries. <br />
            <span className="v3-a-quiet">One studio that gets it.</span>
          </h2>
          <p className="v3-lead">
            We&apos;ve built and shipped across these sectors. Each one taught us something we now bring to the next client&apos;s project.
          </p>
        </div>

        <div className="v3-in-list">
          {INDUSTRIES.map((i) => (
            <article key={i.name} className="v3-in-item">
              <div className="v3-in-top">
                <h3 className="v3-in-name">{i.name}</h3>
                {/* One text node on purpose, so "Recent · …" reads as one line. */}
                <div className="v3-in-recent">{`Recent · ${i.examples}`}</div>
              </div>
              <p className="v3-in-blurb">{i.blurb}</p>
            </article>
          ))}
        </div>

        <div className="v3-in-foot">
          Don&apos;t see your industry?{' '}
          <a href="#contact" className="v3-link">
            We adapt fast — let&apos;s talk <span className="arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Industries;
