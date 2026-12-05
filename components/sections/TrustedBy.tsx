/**
 * Horizontal marquee of real client names, faded at the edges. Real-business
 * agencies put a "trusted by" strip below the hero — design-portfolio templates
 * almost never do, so it breaks the "AI-generated portfolio" feel immediately.
 *
 * The names are a list (one line each for search engines and screen readers).
 * The second copy only exists so the CSS loop has no gap, so it is aria-hidden.
 */

const CLIENTS = [
  'ChainShots',
  'Rivali Park',
  'Serene Homes',
  'RMPD Jewellers',
  'Envirofluent ERP',
  'PuneAIJobs',
  'MyBiniyog',
  'News & Media',
];

function ClientRow({ copy }: { copy?: boolean }) {
  return (
    <ul className="v3-tb-row" aria-hidden={copy ? 'true' : undefined}>
      {CLIENTS.map((name) => (
        <li key={name} className="v3-tb-item">
          <span className="v3-tb-name">{name}</span>
          <span className="v3-tb-sep" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}

export function TrustedBy() {
  return (
    <section className="v3-tb" aria-label="Clients we've worked with">
      <div className="v3-wrap">
        <div className="v3-tb-head">
          <div className="v3-label">
            Trusted by founders building in fintech, real estate, news, jobs, retail &amp; manufacturing
          </div>
        </div>
        <div className="v3-marquee v3-tb-marquee">
          <div className="v3-marquee-track v3-tb-track">
            <ClientRow />
            <ClientRow copy />
          </div>
        </div>
      </div>
    </section>
  );
}

export default TrustedBy;
