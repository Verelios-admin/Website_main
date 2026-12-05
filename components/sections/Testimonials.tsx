'use client';

import { GBP_RATING, GBP_REVIEW_COUNT } from '@/lib/schema';

// Real, verified 5★ Google reviews (from the Verelios Labs Google Business
// Profile — see GBP_RATING / GBP_REVIEW_COUNT in lib/schema.ts). Text lightly
// trimmed for length; names are
// the reviewers' real public names.
const TESTIMONIALS = [
  {
    quote:
      'From domain setup to live launch, the entire process was smooth and well-communicated. Our website ranks well on Google too, thanks to the SEO-ready structure they built. Best website developers in Kanpur for small and medium businesses.',
    name: 'Shrawan Garg',
    role: 'Verified Google review',
    tag: 'Website development',
    color: '#3473da',
  },
  {
    quote:
      'They built our website really well — the design, performance and overall quality exceeded expectations. What impressed me most is the range of tech support, from app and web development to ERP and CRM. Highly recommended.',
    name: 'Tanay Trivedi',
    role: 'Verified Google review',
    tag: 'Website + tech',
    color: '#8558ec',
  },
  {
    quote:
      'Had a really great experience building a custom website for my company. They are super reliable and committed exactly to the timeline — I got the work done even before my deadline, and my website has reached so many customers.',
    name: 'Bhavesh Singh',
    role: 'Verified Google review',
    tag: 'Custom website',
    color: '#048196',
  },
  {
    quote:
      'They provided the best services needed for the app, published it on the App Store, and also handle maintenance. They released my app on both the Play Store and the App Store.',
    name: 'Maitrey Deshpande',
    role: 'Verified Google review',
    tag: 'Mobile app',
    color: '#cd3e85',
  },
  {
    quote:
      'Verelios’s ERP software integrated all our factory operations — production, inventory, quality and maintenance — into one system. Manufacturing efficiency improved 25% and the ROI was clearly visible within 12 months. Best ERP software company in Kanpur.',
    name: 'Agile Horses ERP',
    role: 'Verified Google review',
    tag: 'ERP software',
    color: '#a46907',
  },
  {
    quote:
      'A great experience working with Verelios Labs for website development. Highly professional, responsive, and they understand client requirements very well. They delivered a clean, modern and fully functional website.',
    name: 'Sumit Prasad',
    role: 'Verified Google review',
    tag: 'Website development',
    color: '#0b875e',
  },
];

function Avatar({ name, lead = false }: { name: string; lead?: boolean }) {
  const initials = name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('');
  return <div className={lead ? 'v3-rev-avatar is-lead' : 'v3-rev-avatar'}>{initials}</div>;
}

export function Testimonials() {
  const [lead, ...rest] = TESTIMONIALS;

  return (
    <section id="testimonials" className="v3-section v3-chalk v3-rev">
      <div className="v3-wrap">
        <div className="v3-head">
          <div className="v3-label">Client love</div>
          <h2 className="v3-h2">
            Don&apos;t just take <br />
            our word for it.
          </h2>
          <div className="v3-rev-rating">
            <div className="v3-rev-score">
              {GBP_RATING}<span className="v3-rev-outof"> / 5.0</span>
            </div>
            <div className="v3-rev-score-meta">
              {GBP_RATING} average rating from {GBP_REVIEW_COUNT} Google reviews
            </div>
          </div>
        </div>

        <article className="v3-rev-lead">
          <div className="v3-rev-lead-mark" aria-hidden="true">&ldquo;</div>
          <div className="v3-rev-lead-main">
            <p className="v3-rev-lead-quote">{lead.quote}</p>
            <div className="v3-rev-person">
              <Avatar name={lead.name} lead />
              <div className="v3-rev-who">
                <div className="v3-rev-name">{lead.name}</div>
                <div className="v3-rev-role">{lead.role}</div>
              </div>
              <div className="v3-chip v3-rev-tag"><span className="dot" aria-hidden="true" />{lead.tag}</div>
            </div>
          </div>
        </article>

        <div className="v3-rev-grid">
          {rest.map((t) => (
            <article key={t.name} className="v3-card v3-rev-card">
              <div className="v3-rev-card-top">
                <div className="v3-rev-mark" aria-hidden="true">&ldquo;</div>
                <div className="v3-rev-cardtag">{t.tag}</div>
              </div>
              <p className="v3-rev-quote">{t.quote}</p>
              <div className="v3-rev-person">
                <Avatar name={t.name} />
                <div className="v3-rev-who">
                  <div className="v3-rev-name">{t.name}</div>
                  <div className="v3-rev-role">{t.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
