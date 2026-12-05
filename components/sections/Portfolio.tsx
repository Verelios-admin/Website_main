'use client';

interface Project {
  id: ProjectId;
  eyebrow: string;
  title: string;
  tagline: string;
  metric: string;
  href: string | null;
  surface: string;
  chips: string[];
  accent: string;       // CSS color for stage glow + accent text
  accentBg: string;     // radial rgba for the card stage background
}

type ProjectId =
  | 'chainshots' | 'supersquad' | 'rivali' | 'serene' | 'news'
  | 'rmpd' | 'epp' | 'pune' | 'biniyog';

const PROJECTS: Project[] = [
  {
    id: 'chainshots',
    eyebrow: 'Crypto news · iOS + Android + Web',
    title: 'ChainShots',
    tagline: 'Curated crypto news and market briefings — web, iOS and Android.',
    metric: '5,000+ active users at launch',
    href: 'https://chainshots.com/',
    surface: 'Web · iOS · Android',
    chips: ['Crypto news', 'Daily brief', 'iOS', 'Android'],
    accent: '#2997ff',
    accentBg: 'rgba(41,151,255,0.18)',
  },
  {
    id: 'supersquad',
    eyebrow: 'Travel & wellness · Web',
    title: 'SuperSquad',
    tagline: 'Travel to transform — fitness & wellness retreats, from Muay Thai in Thailand to padel in Bali.',
    metric: 'Booking-ready platform for a VC-backed travel brand',
    href: 'https://supersquad.club/',
    surface: 'Web',
    chips: ['Retreats', 'Bookings', 'Community'],
    accent: '#ff476a',
    accentBg: 'rgba(244,63,94,0.16)',
  },
  {
    id: 'rivali',
    eyebrow: 'Real estate · Web',
    title: 'Rivali Park',
    tagline: 'A premium property platform with virtual tours and a clean editorial feel.',
    metric: '2× more property inquiries in the first month',
    href: 'https://www.rivalipark2.com/',
    surface: 'Web',
    chips: ['Next.js', 'Framer Motion', 'Google Maps', 'SEO'],
    accent: '#f97316',
    accentBg: 'rgba(249,115,22,0.16)',
  },
  {
    id: 'serene',
    eyebrow: 'Real estate · Web + Mobile',
    title: 'Serene Homes',
    tagline: 'Real estate, end-to-end — on every device.',
    metric: '40% more lead conversions after launch',
    href: 'https://www.serenehomes.co.in/',
    surface: 'Web · iOS · Android',
    chips: ['React Native', 'Node.js', 'MongoDB', 'Firebase'],
    accent: '#22c55e',
    accentBg: 'rgba(34,197,94,0.16)',
  },
  {
    id: 'news',
    eyebrow: 'Media · Web',
    title: 'News & Media',
    tagline: 'Real-time news with personalised feeds and reading lists.',
    metric: 'Delivered in 2.5 weeks · 3× faster page loads',
    href: null,
    surface: 'Web · PWA',
    chips: ['Next.js', 'TypeScript', 'Firebase', 'Push'],
    accent: '#f59e0b',
    accentBg: 'rgba(245,158,11,0.16)',
  },
  {
    id: 'rmpd',
    eyebrow: 'Retail · Web',
    title: 'RMPD Jewellers',
    tagline: 'An online catalogue for a heritage jewellery house.',
    metric: '60% increase in customer inquiries',
    href: 'https://www.rmpdjewellers.com/',
    surface: 'Web',
    chips: ['Catalogue', 'Premium craft', 'Fine accessories'],
    accent: '#fb7185',
    accentBg: 'rgba(251,113,133,0.16)',
  },
  {
    id: 'epp',
    eyebrow: 'ERP · Internal software',
    title: 'Envirofluent ERP',
    tagline: 'A custom ERP and operations dashboard for a manufacturing client.',
    metric: 'Reduced manual work by 70% for the ops team',
    href: 'https://www.envirofluent.com/',
    surface: 'Web · Internal',
    chips: ['ERP', 'Automation', 'Reporting'],
    accent: '#06b6d4',
    accentBg: 'rgba(6,182,212,0.16)',
  },
  {
    id: 'pune',
    eyebrow: 'Jobs · AI',
    title: 'PuneAIJobs',
    tagline: 'An AI-powered job aggregator with smart scraping and intent filters.',
    metric: '10,000+ job listings aggregated at launch',
    // href intentionally null: https://www.puneaijobs.com/ returns HTTP 500 (a
    // Next.js error page) on both www and apex, verified across repeated checks on
    // 2026-07-29. Sending visitors from a portfolio "View live" link to a server
    // error is worse than showing no link. Restore the href once the site is back.
    href: null,
    surface: 'Web · AI',
    chips: ['AI', 'Smart filters', 'Career platform'],
    accent: '#a86fff',
    accentBg: 'rgba(139,92,246,0.16)',
  },
  {
    id: 'biniyog',
    eyebrow: 'Stock advisory · Web + Mobile',
    title: 'MyBiniyog',
    tagline: 'Curated stock recommendations with target prices and conviction scores.',
    metric: 'Web + mobile delivered in four weeks',
    href: 'https://www.mybiniyog.com/',
    surface: 'Web · iOS · Android',
    chips: ['Stock picks', 'Advisory', 'Targets'],
    accent: '#a3e635',
    accentBg: 'rgba(163,230,53,0.16)',
  },
];

/* =====================================================
   Light palette for the mockup drawings (v3 tokens as
   literal hex — SVG presentation attributes need values)
   ===================================================== */

const INK = '#1D1C1A';
const BODY = '#4B4640';
const META = '#6F6960';
const HAIR = '#E6E1DA';
const HAIR2 = '#D6CFC5';
const TILE = '#FAF8F5';
const SAND = '#F1EDE7';
const LILAC = '#E5E4F6';
const EMBER = '#EC4E1C';
const DEEP = '#CF4014';
const SOFT = '#FDEBE2';
const TINT = 'rgba(236,78,28,0.07)';
const TINT_LINE = 'rgba(236,78,28,0.22)';
const GAIN = '#1E8A52';
const GAIN_SOFT = 'rgba(30,138,82,0.12)';
const WHITE = '#FFFFFF';

const SVG_STYLE = { width: '100%', height: 'auto', display: 'block', overflow: 'visible' } as const;

/* =====================================================
   Shared chrome — a white app window + a slim phone
   ===================================================== */

function AppWindow({ url }: { url: string }) {
  return (
    <>
      <rect x="16" y="16" width="448" height="228" rx="10" fill={WHITE} />
      <path d="M16 26a10 10 0 0 1 10-10h428a10 10 0 0 1 10 10v18H16z" fill={TILE} />
      <line x1="16" y1="44.5" x2="464" y2="44.5" stroke={HAIR} />
      <circle cx="31" cy="30" r="3.2" fill={HAIR2} />
      <circle cx="42" cy="30" r="3.2" fill={HAIR2} />
      <circle cx="53" cy="30" r="3.2" fill={HAIR2} />
      <rect x="170" y="22.5" width="140" height="15" rx="7.5" fill={WHITE} stroke={HAIR} />
      <text x="240" y="33" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8.5" fill={META}>
        {url}
      </text>
      <rect x="16" y="16" width="448" height="228" rx="10" fill="none" stroke={HAIR2} />
    </>
  );
}

function PhoneShell({ w, h }: { w: number; h: number }) {
  return (
    <>
      <rect x="0" y="0" width={w} height={h} rx="14" fill={INK} />
      <rect x="3.5" y="4" width={w - 7} height={h - 8} rx="11" fill={WHITE} />
      <rect x={w / 2 - 10} y="8" width="20" height="5" rx="2.5" fill={INK} />
    </>
  );
}

/* =====================================================
   Per-project mockups
   ===================================================== */

function ChainShotsMockup() {
  // App window + phone — crypto news app
  return (
    <svg viewBox="0 0 480 300" style={SVG_STYLE} aria-hidden="true">
      <AppWindow url="chainshots.com" />

      {/* Top section heading */}
      <text x="34" y="62" fontFamily="var(--font-display)" fontSize="11" fontWeight="600" fill={INK}>Today&apos;s brief</text>
      <rect x="116" y="54" width="36" height="12" rx="6" fill={SOFT} stroke={TINT_LINE} />
      <text className="pm-blink" x="134" y="63" textAnchor="middle" fontFamily="var(--font-display)" fontSize="6" fontWeight="700" fill={DEEP}>● LIVE</text>
      <text x="318" y="62" fontFamily="var(--font-text)" fontSize="8" fill={META}>9:41 IST · 14 new this morning</text>

      {/* Featured news card */}
      <rect x="34" y="74" width="248" height="154" rx="7" fill={TILE} stroke={HAIR} />
      <rect x="42" y="82" width="232" height="62" rx="5" fill={SOFT} />
      <text className="pm-breathe" x="158" y="118" textAnchor="middle" fontFamily="var(--font-display)" fontSize="20" fontWeight="700" fill="rgba(236,78,28,0.3)">BTC</text>
      <rect className="pm-featured-badge" x="48" y="88" width="44" height="14" rx="7" fill={DEEP} />
      <text x="70" y="98" textAnchor="middle" fontFamily="var(--font-display)" fontSize="7" fontWeight="700" fill={WHITE}>FEATURED</text>
      <text x="42" y="160" fontFamily="var(--font-display)" fontSize="11" fontWeight="600" fill={INK}>Bitcoin breaks $70K as ETF inflows surge</text>
      <text x="42" y="174" fontFamily="var(--font-display)" fontSize="11" fontWeight="600" fill={INK}>on record institutional demand</text>
      <text x="42" y="194" fontFamily="var(--font-text)" fontSize="8" fill={META}>Markets · 6 min read · 4 min ago</text>
      <rect x="42" y="204" width="58" height="14" rx="7" fill={WHITE} stroke={HAIR2} />
      <text x="71" y="214" textAnchor="middle" fontFamily="var(--font-display)" fontSize="7" fontWeight="600" fill={INK}>Read →</text>

      {/* Secondary news list */}
      <text x="296" y="86" fontFamily="var(--font-display)" fontSize="9" fontWeight="600" fill={INK}>More briefs</text>

      <rect x="296" y="94" width="150" height="40" rx="6" fill={WHITE} stroke={HAIR} />
      <rect x="302" y="100" width="26" height="28" rx="4" fill={LILAC} />
      <text x="315" y="118" textAnchor="middle" fontFamily="var(--font-display)" fontSize="8" fontWeight="700" fill={BODY}>ETH</text>
      <text x="334" y="111" fontFamily="var(--font-display)" fontSize="8" fontWeight="600" fill={INK}>Ethereum upgrade goes</text>
      <text x="334" y="120" fontFamily="var(--font-display)" fontSize="8" fontWeight="600" fill={INK}>live on mainnet</text>
      <text x="334" y="130" fontFamily="var(--font-text)" fontSize="7" fill={META}>18 min · DeFi</text>

      <rect x="296" y="140" width="150" height="40" rx="6" fill={WHITE} stroke={HAIR} />
      <rect x="302" y="146" width="26" height="28" rx="4" fill={SAND} />
      <text x="315" y="164" textAnchor="middle" fontFamily="var(--font-display)" fontSize="8" fontWeight="700" fill={BODY}>SOL</text>
      <text x="334" y="157" fontFamily="var(--font-display)" fontSize="8" fontWeight="600" fill={INK}>Solana hits all-time</text>
      <text x="334" y="166" fontFamily="var(--font-display)" fontSize="8" fontWeight="600" fill={INK}>high TPS in stress test</text>
      <text x="334" y="176" fontFamily="var(--font-text)" fontSize="7" fill={META}>42 min · Tech</text>

      <rect x="296" y="186" width="150" height="40" rx="6" fill={WHITE} stroke={HAIR} />
      <rect x="302" y="192" width="26" height="28" rx="4" fill={SOFT} />
      <text x="315" y="210" textAnchor="middle" fontFamily="var(--font-display)" fontSize="7" fontWeight="700" fill={DEEP}>REG</text>
      <text x="334" y="203" fontFamily="var(--font-display)" fontSize="8" fontWeight="600" fill={INK}>SEC clears two new</text>
      <text x="334" y="212" fontFamily="var(--font-display)" fontSize="8" fontWeight="600" fill={INK}>spot ETH ETF filings</text>
      <text x="334" y="222" fontFamily="var(--font-text)" fontSize="7" fill={META}>1 hr · Regulation</text>

      {/* Phone overlay — front-right */}
      <g transform="translate(348, 110)">
        <PhoneShell w={92} h={148} />
        <text x="10" y="28" fontFamily="var(--font-display)" fontSize="7" fontWeight="700" fill={INK}>ChainShots</text>
        <text x="10" y="36" fontFamily="var(--font-text)" fontSize="5" fill={META}>Daily brief</text>

        <rect x="10" y="42" width="72" height="34" rx="5" fill={SOFT} stroke={TINT_LINE} />
        <rect className="pm-pulse" x="14" y="46" width="18" height="6" rx="3" fill={DEEP} />
        <text x="23" y="51" textAnchor="middle" fontFamily="var(--font-display)" fontSize="4" fontWeight="700" fill={WHITE}>TOP</text>
        <text x="14" y="62" fontFamily="var(--font-display)" fontSize="6" fontWeight="700" fill={INK}>BTC tops $70K</text>
        <text x="14" y="70" fontFamily="var(--font-text)" fontSize="5" fill={META}>4 min · Markets</text>

        <rect x="10" y="80"  width="72" height="20" rx="4" fill={TILE} />
        <text x="14" y="91" fontFamily="var(--font-display)" fontSize="5" fontWeight="600" fill={INK}>ETH upgrade live</text>
        <text x="14" y="98" fontFamily="var(--font-text)" fontSize="4" fill={META}>18m</text>

        <rect x="10" y="104" width="72" height="20" rx="4" fill={TILE} />
        <text x="14" y="115" fontFamily="var(--font-display)" fontSize="5" fontWeight="600" fill={INK}>Solana sets ATH TPS</text>
        <text x="14" y="122" fontFamily="var(--font-text)" fontSize="4" fill={META}>42m</text>

        <rect x="10" y="128" width="72" height="10" rx="5" fill={SAND} />
        <rect className="pm-tab" x="12" y="129" width="22" height="8" rx="4" fill={EMBER} />
      </g>
    </svg>
  );
}

function RivaliMockup() {
  // App window — property listings grid
  return (
    <svg viewBox="0 0 480 260" style={SVG_STYLE} aria-hidden="true">
      <AppWindow url="rivalipark2.com" />

      {/* hero band */}
      <rect x="34" y="56" width="412" height="50" rx="7" fill={TINT} stroke={TINT_LINE} />
      <text x="50" y="76" fontFamily="var(--font-display)" fontSize="13" fontWeight="600" fill={INK}>Premium homes for modern living.</text>
      <rect className="pm-pulse" x="50" y="84" width="120" height="14" rx="7" fill={DEEP} />
      <text x="110" y="94" textAnchor="middle" fontFamily="var(--font-display)" fontSize="8" fontWeight="600" fill={WHITE}>Schedule a visit</text>

      {/* travelling highlight ring across the 3 property cards */}
      <rect className="pm-highlight-3-h" x="34" y="120" width="132" height="110" rx="7" fill="none" stroke={EMBER} strokeWidth="1.5" opacity="0.6" />

      {/* listings (3 cards) */}
      <g>
        <rect x="34" y="120" width="132" height="110" rx="7" fill={WHITE} stroke={HAIR} />
        <rect x="42" y="128" width="116" height="50" rx="5" fill={SOFT} />
        <text x="100" y="158" textAnchor="middle" fontFamily="var(--font-display)" fontSize="22" fontWeight="700" fill="rgba(236,78,28,0.32)">3 BHK</text>
        <text x="42" y="194" fontFamily="var(--font-display)" fontSize="9" fontWeight="600" fill={INK}>Garden Vista</text>
        <text x="42" y="206" fontFamily="var(--font-mono)" fontSize="8" fill={META}>₹1.4 Cr · 1,650 sqft</text>
        <rect className="pm-pulse" x="42" y="212" width="44" height="12" rx="6" fill={SOFT} />
        <text x="64" y="220" textAnchor="middle" fontFamily="var(--font-display)" fontSize="6" fontWeight="600" fill={DEEP}>New</text>
      </g>

      <g className="pm-fade pm-d1">
        <rect x="174" y="120" width="132" height="110" rx="7" fill={WHITE} stroke={HAIR} />
        <rect x="182" y="128" width="116" height="50" rx="5" fill={LILAC} />
        <text x="240" y="158" textAnchor="middle" fontFamily="var(--font-display)" fontSize="22" fontWeight="700" fill="rgba(29,28,26,0.18)">2 BHK</text>
        <text x="182" y="194" fontFamily="var(--font-display)" fontSize="9" fontWeight="600" fill={INK}>Skyline Court</text>
        <text x="182" y="206" fontFamily="var(--font-mono)" fontSize="8" fill={META}>₹95 L · 1,120 sqft</text>
        <rect className="pm-pulse" x="182" y="212" width="56" height="12" rx="6" fill={GAIN_SOFT} style={{ animationDelay: '0.4s' }} />
        <text x="210" y="220" textAnchor="middle" fontFamily="var(--font-display)" fontSize="6" fontWeight="600" fill={GAIN}>Selling fast</text>
      </g>

      <g className="pm-fade pm-d2">
        <rect x="314" y="120" width="132" height="110" rx="7" fill={WHITE} stroke={HAIR} />
        <rect x="322" y="128" width="116" height="50" rx="5" fill={SAND} />
        <text x="380" y="158" textAnchor="middle" fontFamily="var(--font-display)" fontSize="22" fontWeight="700" fill="rgba(29,28,26,0.18)">4 BHK</text>
        <text x="322" y="194" fontFamily="var(--font-display)" fontSize="9" fontWeight="600" fill={INK}>Royal Heights</text>
        <text x="322" y="206" fontFamily="var(--font-mono)" fontSize="8" fill={META}>₹2.8 Cr · 2,400 sqft</text>
        <rect className="pm-pulse" x="322" y="212" width="48" height="12" rx="6" fill={SAND} style={{ animationDelay: '0.8s' }} />
        <text x="346" y="220" textAnchor="middle" fontFamily="var(--font-display)" fontSize="6" fontWeight="600" fill={BODY}>Premium</text>
      </g>
    </svg>
  );
}

function SereneMockup() {
  // App window with overlapping phone — both showing real estate
  return (
    <svg viewBox="0 0 480 300" style={SVG_STYLE} aria-hidden="true">
      <AppWindow url="serenehomes.co.in" />

      {/* map background on the window */}
      <rect x="34" y="56" width="278" height="172" rx="7" fill="#F4F0EA" stroke={HAIR} />
      {/* map "streets" */}
      <path d="M 34 100 L 312 130" stroke={WHITE} strokeWidth="3" />
      <path d="M 34 150 L 312 90"  stroke={WHITE} strokeWidth="3" />
      <path d="M 80 56  L 110 228" stroke={WHITE} strokeWidth="3" />
      <path d="M 200 56 L 240 228" stroke={WHITE} strokeWidth="3" />

      {/* drawing line connecting the pins */}
      <polyline className="pm-line" points="100,130 200,100 250,170" fill="none" stroke="rgba(236,78,28,0.6)" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="3 4" />

      {/* map pins */}
      <g className="pm-pin">
        <circle cx="100" cy="130" r="8" fill={EMBER} />
        <circle cx="100" cy="130" r="14" fill={EMBER} opacity="0.18" />
      </g>
      {/* radar ring around the featured pin */}
      <circle className="pm-ring" cx="100" cy="130" r="14" fill="none" stroke={EMBER} strokeWidth="1.4" style={{ transformOrigin: '100px 130px' } as React.CSSProperties} />

      <g className="pm-pin" style={{ animationDelay: '0.4s' }}>
        <circle cx="200" cy="100" r="6" fill={INK} />
        <circle cx="200" cy="100" r="11" fill={INK} opacity="0.1" />
      </g>
      <g className="pm-pin" style={{ animationDelay: '0.8s' }}>
        <circle cx="250" cy="170" r="6" fill={INK} />
        <circle cx="250" cy="170" r="11" fill={INK} opacity="0.1" />
      </g>

      {/* listing side card */}
      <rect x="322" y="56" width="124" height="172" rx="7" fill={WHITE} stroke={HAIR} />
      <text x="332" y="72" fontFamily="var(--font-display)" fontSize="9" fontWeight="600" fill={INK}>Nearby</text>
      <g className="pm-fade pm-d0">
        <rect x="332" y="80"  width="104" height="36" rx="5" fill={SOFT} stroke={TINT_LINE} />
        <text x="340" y="93" fontFamily="var(--font-display)" fontSize="8" fontWeight="600" fill={INK}>Serene Pines</text>
        <text x="340" y="104" fontFamily="var(--font-mono)" fontSize="7" fill={META}>₹1.2 Cr</text>
      </g>
      <g className="pm-fade pm-d1">
        <rect x="332" y="120" width="104" height="36" rx="5" fill={TILE} />
        <text x="340" y="133" fontFamily="var(--font-display)" fontSize="8" fontWeight="600" fill={INK}>Serene Heights</text>
        <text x="340" y="144" fontFamily="var(--font-mono)" fontSize="7" fill={META}>₹85 L</text>
      </g>
      <g className="pm-fade pm-d2">
        <rect x="332" y="160" width="104" height="36" rx="5" fill={TILE} />
        <text x="340" y="173" fontFamily="var(--font-display)" fontSize="8" fontWeight="600" fill={INK}>Serene Lake</text>
        <text x="340" y="184" fontFamily="var(--font-mono)" fontSize="7" fill={META}>₹1.6 Cr</text>
      </g>

      {/* small phone overlay (bottom-right) */}
      <g transform="translate(360, 156)">
        <PhoneShell w={84} h={138} />
        <text x="10" y="28" fontFamily="var(--font-display)" fontSize="7" fontWeight="600" fill={INK}>Serene</text>
        <rect x="10" y="34" width="64" height="36" rx="4" fill={SOFT} />
        <text x="42" y="55" textAnchor="middle" fontFamily="var(--font-display)" fontSize="10" fontWeight="700" fill="rgba(207,64,20,0.6)">3 BHK</text>
        <rect className="pm-fade pm-d3" x="10" y="74" width="64" height="18" rx="3" fill={TILE} stroke={HAIR} />
        <rect className="pm-fade pm-d4" x="10" y="96" width="64" height="18" rx="3" fill={TILE} stroke={HAIR} />
        <rect className="pm-pulse" x="10" y="118" width="64" height="10" rx="5" fill={DEEP} />
        <text x="42" y="125" textAnchor="middle" fontFamily="var(--font-display)" fontSize="5" fontWeight="600" fill={WHITE}>Book a visit</text>
      </g>
    </svg>
  );
}

function NewsMockup() {
  // App window — news feed
  return (
    <svg viewBox="0 0 480 260" style={SVG_STYLE} aria-hidden="true">
      <AppWindow url="news app" />

      {/* category tabs */}
      <text x="34" y="64" fontFamily="var(--font-display)" fontSize="11" fontWeight="600" fill={INK}>Top stories</text>
      <rect className="pm-pulse" x="106" y="56" width="44" height="14" rx="7" fill={SOFT} stroke={TINT_LINE} />
      <text x="128" y="65" textAnchor="middle" fontFamily="var(--font-display)" fontSize="7" fontWeight="600" fill={DEEP}>For you</text>
      <text x="166" y="65" fontFamily="var(--font-display)" fontSize="8" fill={META}>Tech</text>
      <text x="200" y="65" fontFamily="var(--font-display)" fontSize="8" fill={META}>Finance</text>
      <text x="246" y="65" fontFamily="var(--font-display)" fontSize="8" fill={META}>Sports</text>
      <text x="288" y="65" fontFamily="var(--font-display)" fontSize="8" fill={META}>Culture</text>

      {/* travelling highlight ring through 3 articles (steps ~52px) */}
      <rect className="pm-highlight-3-md" x="34" y="78" width="412" height="46" rx="7" fill="none" stroke={EMBER} strokeWidth="1.5" opacity="0.6" />

      {/* article rows */}
      <g>
        <rect x="34" y="78"  width="412" height="46" rx="7" fill={WHITE} stroke={HAIR} />
        <rect x="42" y="86"  width="80"  height="30" rx="4" fill={SOFT} />
        <text className="pm-blink" x="82"  y="105" textAnchor="middle" fontFamily="var(--font-display)" fontSize="9" fontWeight="700" fill={DEEP}>● LIVE</text>
        <text x="132" y="98"  fontFamily="var(--font-display)" fontSize="10" fontWeight="600" fill={INK}>RBI keeps repo rate steady at 6.50%</text>
        <text x="132" y="112" fontFamily="var(--font-text)" fontSize="8" fill={META}>Finance · 2 min read · 4 min ago</text>
      </g>
      <g className="pm-fade pm-d1">
        <rect x="34" y="130" width="412" height="46" rx="7" fill={WHITE} stroke={HAIR} />
        <rect x="42" y="138" width="80"  height="30" rx="4" fill={LILAC} />
        <text x="82"  y="157" textAnchor="middle" fontFamily="var(--font-display)" fontSize="9" fontWeight="700" fill={BODY}>TECH</text>
        <text x="132" y="150" fontFamily="var(--font-display)" fontSize="10" fontWeight="600" fill={INK}>India crosses 900M internet users</text>
        <text x="132" y="164" fontFamily="var(--font-text)" fontSize="8" fill={META}>Tech · 4 min read · 18 min ago</text>
      </g>
      <g className="pm-fade pm-d2">
        <rect x="34" y="182" width="412" height="46" rx="7" fill={WHITE} stroke={HAIR} />
        <rect x="42" y="190" width="80"  height="30" rx="4" fill={SAND} />
        <text x="82"  y="209" textAnchor="middle" fontFamily="var(--font-display)" fontSize="9" fontWeight="700" fill={BODY}>SPORT</text>
        <text x="132" y="202" fontFamily="var(--font-display)" fontSize="10" fontWeight="600" fill={INK}>India clinch series with stunning final-over win</text>
        <text x="132" y="216" fontFamily="var(--font-text)" fontSize="8" fill={META}>Sports · 6 min read · 1 hr ago</text>
      </g>
    </svg>
  );
}

function RmpdMockup() {
  // App window — jewellery catalogue (4-up row)
  return (
    <svg viewBox="0 0 480 260" style={SVG_STYLE} aria-hidden="true">
      <AppWindow url="rmpdjewellers.com" />

      <text x="34" y="64" fontFamily="var(--font-display)" fontSize="11" fontWeight="600" fill={INK}>Bridal collection</text>
      <text x="34" y="76" fontFamily="var(--font-text)" fontSize="8" fill={META}>22kt gold · Handcrafted in Patna</text>

      {/* 4 product tiles */}
      {[
        { x: 34,  y: 86, label: 'Sita Set' },
        { x: 142, y: 86, label: 'Devi Necklace' },
        { x: 250, y: 86, label: 'Rana Earrings' },
        { x: 358, y: 86, label: 'Royal Mangalsutra' },
      ].map((p, i) => (
        <g key={p.label}>
          <rect x={p.x} y={p.y} width="100" height="142" rx="7" fill={TILE} stroke={HAIR} />
          {/* product silhouette = warm concentric circles */}
          <g
            className="pm-breathe"
            style={{ animationDelay: `${i * 0.3}s`, transformOrigin: `${p.x + 50}px ${p.y + 50}px` } as React.CSSProperties}
          >
            <circle cx={p.x + 50} cy={p.y + 50} r="30" fill={SOFT} />
            <circle cx={p.x + 50} cy={p.y + 50} r="20" fill="rgba(236,78,28,0.28)" />
            <circle cx={p.x + 50} cy={p.y + 50} r="10" fill={WHITE} opacity="0.85" />
          </g>
          <text x={p.x + 50} y={p.y + 108} textAnchor="middle" fontFamily="var(--font-display)" fontSize="8" fontWeight="600" fill={INK}>{p.label}</text>
          <text x={p.x + 50} y={p.y + 120} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="7" fill={META}>₹ on request</text>
          <rect
            className="pm-pulse"
            x={p.x + 12} y={p.y + 126} width="76" height="10" rx="5"
            fill={i === 0 ? DEEP : WHITE}
            stroke={i === 0 ? 'none' : HAIR2}
            style={{ animationDelay: `${i * 0.25}s` } as React.CSSProperties}
          />
          <text x={p.x + 50} y={p.y + 133} textAnchor="middle" fontFamily="var(--font-display)" fontSize="5" fontWeight="600" fill={i === 0 ? WHITE : INK}>Enquire</text>
        </g>
      ))}
    </svg>
  );
}

function EppMockup() {
  // App window — ERP dashboard with bar chart + KPI tiles
  return (
    <svg viewBox="0 0 480 260" style={SVG_STYLE} aria-hidden="true">
      <AppWindow url="envirofluent.com" />

      <text x="34" y="64" fontFamily="var(--font-display)" fontSize="11" fontWeight="600" fill={INK}>Operations dashboard</text>
      <circle className="pm-blink" cx="40" cy="74" r="2.5" fill={GAIN} />
      <text x="46" y="76" fontFamily="var(--font-text)" fontSize="8" fill={META}>Live · 12 plants · 4 regions</text>

      {/* travelling highlight ring across the 4 KPI tiles */}
      <rect className="pm-highlight-4-h" x="34" y="86" width="100" height="44" rx="6" fill="none" stroke={EMBER} strokeWidth="1.5" opacity="0.6" />

      {/* KPI row */}
      <g>
        <rect x="34" y="86" width="100" height="44" rx="6" fill={SOFT} stroke={TINT_LINE} />
        <text x="42" y="100" fontFamily="var(--font-mono)" fontSize="7" fill={META}>UPTIME</text>
        <text x="42" y="118" fontFamily="var(--font-display)" fontSize="16" fontWeight="600" fill={INK}>99.4%</text>
      </g>
      <g>
        <rect x="142" y="86" width="100" height="44" rx="6" fill={WHITE} stroke={HAIR} />
        <text x="150" y="100" fontFamily="var(--font-mono)" fontSize="7" fill={META}>ORDERS · 24h</text>
        <text x="150" y="118" fontFamily="var(--font-display)" fontSize="16" fontWeight="600" fill={INK}>1,284</text>
      </g>
      <g>
        <rect className="pm-pulse" x="250" y="86" width="100" height="44" rx="6" fill={WHITE} stroke={HAIR} />
        <text x="258" y="100" fontFamily="var(--font-mono)" fontSize="7" fill={META}>ALERTS</text>
        <text x="258" y="118" fontFamily="var(--font-display)" fontSize="16" fontWeight="600" fill={INK}>3</text>
        <circle className="pm-blink" cx="338" cy="98" r="3" fill={EMBER} />
      </g>
      <g>
        <rect x="358" y="86" width="88" height="44" rx="6" fill={WHITE} stroke={HAIR} />
        <text x="366" y="100" fontFamily="var(--font-mono)" fontSize="7" fill={META}>MARGIN</text>
        <text x="366" y="118" fontFamily="var(--font-display)" fontSize="16" fontWeight="600" fill={INK}>18%</text>
      </g>

      {/* Bar chart */}
      <rect x="34" y="138" width="412" height="92" rx="7" fill={TILE} stroke={HAIR} />
      <text x="42" y="152" fontFamily="var(--font-display)" fontSize="8" fontWeight="600" fill={INK}>Throughput · last 7 days</text>
      {[
        { x: 50,  h: 30, label: 'M' }, { x: 110, h: 50, label: 'T' },
        { x: 170, h: 36, label: 'W' }, { x: 230, h: 64, label: 'T' },
        { x: 290, h: 44, label: 'F' }, { x: 350, h: 58, label: 'S' },
        { x: 410, h: 48, label: 'S' },
      ].map((b, i) => (
        <g key={i}>
          <rect className="pm-bar" style={{ ['--h' as any]: `${b.h}px`, ['--delay' as any]: `${i * 0.12}s` }} x={b.x - 9} y={222 - b.h} width="20" height={b.h} rx="3" fill={b.h === 64 ? EMBER : HAIR2} />
          <text x={b.x} y={234} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="7" fill={META}>{b.label}</text>
        </g>
      ))}
    </svg>
  );
}

function PuneMockup() {
  // App window — job listings with filter chips
  return (
    <svg viewBox="0 0 480 260" style={SVG_STYLE} aria-hidden="true">
      <AppWindow url="puneaijobs.com" />

      <text x="34" y="64" fontFamily="var(--font-display)" fontSize="11" fontWeight="600" fill={INK}>AI matches for you</text>
      <g className="pm-blink">
        <text x="170" y="64" fontFamily="var(--font-display)" fontSize="11" fontWeight="700" fill={EMBER}>✦</text>
      </g>
      <text x="34" y="76" fontFamily="var(--font-text)" fontSize="8" fill={META}>10,234 listings · sorted by relevance</text>

      {/* filter chips */}
      <g>
        <rect className="pm-pulse" x="34" y="84" width="60" height="16" rx="8" fill={SOFT} stroke={TINT_LINE} />
        <text x="64" y="95" textAnchor="middle" fontFamily="var(--font-display)" fontSize="7" fontWeight="600" fill={DEEP}>Remote</text>
        <rect x="100" y="84" width="60" height="16" rx="8" fill={WHITE} stroke={HAIR} />
        <text x="130" y="95" textAnchor="middle" fontFamily="var(--font-display)" fontSize="7" fontWeight="500" fill={BODY}>Senior</text>
        <rect x="166" y="84" width="76" height="16" rx="8" fill={WHITE} stroke={HAIR} />
        <text x="204" y="95" textAnchor="middle" fontFamily="var(--font-display)" fontSize="7" fontWeight="500" fill={BODY}>₹30 LPA+</text>
        <rect x="248" y="84" width="58" height="16" rx="8" fill={WHITE} stroke={HAIR} />
        <text x="277" y="95" textAnchor="middle" fontFamily="var(--font-display)" fontSize="7" fontWeight="500" fill={BODY}>Pune</text>
      </g>

      {/* travelling highlight ring through 3 job rows (42px steps) */}
      <rect className="pm-highlight-3-sm" x="34" y="110" width="412" height="38" rx="7" fill="none" stroke={EMBER} strokeWidth="1.5" opacity="0.55" />

      {/* job rows */}
      <g>
        <rect x="34" y="110" width="412" height="38" rx="7" fill={WHITE} stroke={HAIR} />
        <rect x="42" y="118" width="22"  height="22" rx="5" fill={SOFT} />
        <text x="72" y="128" fontFamily="var(--font-display)" fontSize="9" fontWeight="600" fill={INK}>Senior Backend Engineer</text>
        <text x="72" y="140" fontFamily="var(--font-text)" fontSize="8" fill={META}>Razorpay · Pune · ₹38–55 LPA</text>
        <rect className="pm-pulse" x="380" y="121" width="58" height="16" rx="8" fill={DEEP} />
        <text x="409" y="132" textAnchor="middle" fontFamily="var(--font-display)" fontSize="7" fontWeight="600" fill={WHITE}>Apply →</text>
      </g>
      <g className="pm-fade pm-d1">
        <rect x="34" y="152" width="412" height="38" rx="7" fill={WHITE} stroke={HAIR} />
        <rect x="42" y="160" width="22"  height="22" rx="5" fill={LILAC} />
        <text x="72" y="170" fontFamily="var(--font-display)" fontSize="9" fontWeight="600" fill={INK}>Product Designer</text>
        <text x="72" y="182" fontFamily="var(--font-text)" fontSize="8" fill={META}>Atlassian · Remote · ₹28–42 LPA</text>
        <rect x="380" y="163" width="58" height="16" rx="8" fill={WHITE} stroke={HAIR2} />
        <text x="409" y="174" textAnchor="middle" fontFamily="var(--font-display)" fontSize="7" fontWeight="600" fill={INK}>Apply</text>
      </g>
      <g className="pm-fade pm-d2">
        <rect x="34" y="194" width="412" height="38" rx="7" fill={WHITE} stroke={HAIR} />
        <rect x="42" y="202" width="22"  height="22" rx="5" fill={SAND} />
        <text x="72" y="212" fontFamily="var(--font-display)" fontSize="9" fontWeight="600" fill={INK}>ML Engineer (NLP)</text>
        <text x="72" y="224" fontFamily="var(--font-text)" fontSize="8" fill={META}>Sarvam AI · Hybrid · ₹45–70 LPA</text>
        <rect x="380" y="205" width="58" height="16" rx="8" fill={WHITE} stroke={HAIR2} />
        <text x="409" y="216" textAnchor="middle" fontFamily="var(--font-display)" fontSize="7" fontWeight="600" fill={INK}>Apply</text>
      </g>
    </svg>
  );
}

function BiniyogMockup() {
  // App window + phone — stock recommendation advisory
  return (
    <svg viewBox="0 0 480 300" style={SVG_STYLE} aria-hidden="true">
      <AppWindow url="mybiniyog.com" />

      {/* Heading */}
      <text x="34" y="62" fontFamily="var(--font-display)" fontSize="11" fontWeight="600" fill={INK}>This week&apos;s picks</text>
      <text x="34" y="74" fontFamily="var(--font-text)" fontSize="8" fill={META}>Curated by SEBI-registered analysts · NSE</text>
      <rect className="pm-pulse" x="184" y="54" width="42" height="13" rx="6" fill={SOFT} stroke={TINT_LINE} />
      <text x="205" y="64" textAnchor="middle" fontFamily="var(--font-display)" fontSize="7" fontWeight="700" fill={DEEP}>4 NEW</text>

      {/* Featured pick card */}
      <rect x="34" y="82" width="248" height="146" rx="7" fill={TILE} stroke={HAIR} />
      <rect className="pm-pulse" x="42" y="90" width="44" height="16" rx="8" fill={DEEP} />
      <text x="64" y="101" textAnchor="middle" fontFamily="var(--font-display)" fontSize="8" fontWeight="700" fill={WHITE}>BUY</text>
      <text x="96" y="102" fontFamily="var(--font-display)" fontSize="13" fontWeight="700" fill={INK}>RELIANCE</text>
      <text x="270" y="102" textAnchor="end" fontFamily="var(--font-mono)" fontSize="8" fill={META}>NSE · LARGE-CAP</text>

      {/* Price + target */}
      <text x="42"  y="124" fontFamily="var(--font-mono)" fontSize="7" fill={META}>CURRENT</text>
      <text x="42"  y="140" fontFamily="var(--font-mono)" fontSize="14" fontWeight="500" fill={INK}>₹2,847</text>
      <text x="120" y="124" fontFamily="var(--font-mono)" fontSize="7" fill={META}>TARGET</text>
      <text x="120" y="140" fontFamily="var(--font-mono)" fontSize="14" fontWeight="500" fill={DEEP}>₹3,210</text>
      <text x="200" y="124" fontFamily="var(--font-mono)" fontSize="7" fill={META}>UPSIDE</text>
      <text x="200" y="140" fontFamily="var(--font-mono)" fontSize="14" fontWeight="500" fill={GAIN}>+12.8%</text>

      {/* Sparkline showing target path */}
      <rect x="42" y="148" width="232" height="40" rx="5" fill={WHITE} stroke={HAIR} />
      <polyline className="pm-spark" points="48,180 62,176 78,178 96,172 116,174 138,168 162,164 188,158 214,150 240,148 264,144" fill="none" stroke={EMBER} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
      <line x1="240" y1="148" x2="264" y2="144" stroke={EMBER} strokeWidth="1.6" strokeDasharray="2 2" />
      <circle cx="264" cy="144" r="3" fill={EMBER} />
      {/* Radar ring around the target dot */}
      <circle className="pm-ring" cx="264" cy="144" r="6" fill="none" stroke={EMBER} strokeWidth="1.4" style={{ transformOrigin: '264px 144px' } as React.CSSProperties} />
      <text x="264" y="139" textAnchor="end" fontFamily="var(--font-display)" fontSize="6" fontWeight="700" fill={DEEP}>TARGET</text>

      {/* Conviction — dots fill sequentially */}
      <text x="42"  y="208" fontFamily="var(--font-mono)" fontSize="7" fill={META}>CONVICTION</text>
      <g>
        <circle className="pm-fill-1" cx="118" cy="206" r="3" fill={EMBER} />
        <circle className="pm-fill-2" cx="128" cy="206" r="3" fill={EMBER} />
        <circle className="pm-fill-3" cx="138" cy="206" r="3" fill={EMBER} />
        <circle className="pm-fill-4" cx="148" cy="206" r="3" fill={EMBER} />
        <circle cx="158" cy="206" r="3" fill={HAIR2} />
      </g>
      <text x="42"  y="222" fontFamily="var(--font-display)" fontSize="7" fontWeight="500" fill={BODY}>12-month horizon · Updated 9:30 IST</text>

      {/* Side recommendation list */}
      <text x="296" y="94" fontFamily="var(--font-display)" fontSize="9" fontWeight="600" fill={INK}>Other picks</text>

      <rect x="296" y="102" width="150" height="38" rx="6" fill={WHITE} stroke={HAIR} />
      <rect className="pm-pulse" x="302" y="108" width="30" height="14" rx="6" fill={SOFT} style={{ animationDelay: '0.4s' }} />
      <text x="317" y="118" textAnchor="middle" fontFamily="var(--font-display)" fontSize="7" fontWeight="700" fill={DEEP}>BUY</text>
      <text x="338" y="118" fontFamily="var(--font-display)" fontSize="9" fontWeight="600" fill={INK}>HDFC Bank</text>
      <text x="302" y="132" fontFamily="var(--font-mono)" fontSize="7" fill={META}>Target ₹1,850</text>
      <text x="440" y="132" textAnchor="end" fontFamily="var(--font-display)" fontSize="7" fontWeight="700" fill={GAIN}>+9.4%</text>

      <rect x="296" y="146" width="150" height="38" rx="6" fill={WHITE} stroke={HAIR} />
      <rect x="302" y="152" width="30" height="14" rx="6" fill={SAND} />
      <text x="317" y="162" textAnchor="middle" fontFamily="var(--font-display)" fontSize="7" fontWeight="700" fill={BODY}>HOLD</text>
      <text x="338" y="162" fontFamily="var(--font-display)" fontSize="9" fontWeight="600" fill={INK}>TCS</text>
      <text x="302" y="176" fontFamily="var(--font-mono)" fontSize="7" fill={META}>Target ₹4,200</text>
      <text x="440" y="176" textAnchor="end" fontFamily="var(--font-display)" fontSize="7" fontWeight="700" fill={BODY}>+3.1%</text>

      <rect x="296" y="190" width="150" height="38" rx="6" fill={WHITE} stroke={HAIR} />
      <rect className="pm-pulse" x="302" y="196" width="30" height="14" rx="6" fill={SOFT} style={{ animationDelay: '0.8s' }} />
      <text x="317" y="206" textAnchor="middle" fontFamily="var(--font-display)" fontSize="7" fontWeight="700" fill={DEEP}>BUY</text>
      <text x="338" y="206" fontFamily="var(--font-display)" fontSize="9" fontWeight="600" fill={INK}>INFY</text>
      <text x="302" y="220" fontFamily="var(--font-mono)" fontSize="7" fill={META}>Target ₹2,100</text>
      <text x="440" y="220" textAnchor="end" fontFamily="var(--font-display)" fontSize="7" fontWeight="700" fill={GAIN}>+11.2%</text>

      {/* Phone overlay */}
      <g transform="translate(348, 110)">
        <PhoneShell w={92} h={148} />
        <text x="10" y="28" fontFamily="var(--font-display)" fontSize="7" fontWeight="700" fill={INK}>MyBiniyog</text>
        <text x="10" y="36" fontFamily="var(--font-text)" fontSize="5" fill={META}>Today&apos;s call</text>

        <rect x="10" y="42" width="72" height="56" rx="5" fill={SOFT} stroke={TINT_LINE} />
        <rect className="pm-pulse" x="14" y="46" width="20" height="9" rx="4" fill={DEEP} />
        <text x="24" y="53" textAnchor="middle" fontFamily="var(--font-display)" fontSize="5" fontWeight="700" fill={WHITE}>BUY</text>
        <text x="14" y="68" fontFamily="var(--font-display)" fontSize="8" fontWeight="700" fill={INK}>RELIANCE</text>
        <text x="14" y="78" fontFamily="var(--font-mono)" fontSize="5" fill={META}>₹2,847 → ₹3,210</text>
        <text x="78" y="80" textAnchor="end" fontFamily="var(--font-display)" fontSize="7" fontWeight="700" fill={GAIN}>+12.8%</text>
        <polyline className="pm-spark" points="14,92 22,89 30,90 38,86 46,87 54,82 62,83 70,78 78,76" fill="none" stroke={EMBER} strokeWidth="1.2" strokeLinejoin="round" strokeLinecap="round" />

        <rect x="10" y="104" width="72" height="14" rx="3" fill={TILE} />
        <text x="14" y="113" fontFamily="var(--font-display)" fontSize="6" fontWeight="600" fill={INK}>HDFC Bank</text>
        <text x="78" y="113" textAnchor="end" fontFamily="var(--font-display)" fontSize="6" fontWeight="700" fill={GAIN}>+9.4%</text>

        <rect x="10" y="122" width="72" height="14" rx="3" fill={TILE} />
        <text x="14" y="131" fontFamily="var(--font-display)" fontSize="6" fontWeight="600" fill={INK}>INFY</text>
        <text x="78" y="131" textAnchor="end" fontFamily="var(--font-display)" fontSize="6" fontWeight="700" fill={GAIN}>+11.2%</text>
      </g>
    </svg>
  );
}

function SuperSquadMockup() {
  // App window — travel & wellness retreat listings
  return (
    <svg viewBox="0 0 480 260" style={SVG_STYLE} aria-hidden="true">
      <AppWindow url="supersquad.club" />

      {/* hero band */}
      <rect x="34" y="56" width="412" height="50" rx="7" fill={TINT} stroke={TINT_LINE} />
      <text x="50" y="78" fontFamily="var(--font-display)" fontSize="13" fontWeight="600" fill={INK}>Travel to transform.</text>
      <text x="50" y="92" fontFamily="var(--font-text)" fontSize="8" fill={META}>Fitness &amp; wellness retreats · Body · Soul · Mind</text>
      <rect className="pm-pulse" x="330" y="72" width="102" height="18" rx="9" fill={DEEP} />
      <text x="381" y="84" textAnchor="middle" fontFamily="var(--font-display)" fontSize="8" fontWeight="600" fill={WHITE}>Explore retreats</text>

      {/* travelling highlight ring across the 3 retreat cards */}
      <rect className="pm-highlight-3-h" x="34" y="120" width="132" height="110" rx="7" fill="none" stroke={EMBER} strokeWidth="1.5" opacity="0.6" />

      {/* retreat card 1 — Muay Thai */}
      <g>
        <rect x="34" y="120" width="132" height="110" rx="7" fill={WHITE} stroke={HAIR} />
        <rect x="42" y="128" width="116" height="50" rx="5" fill={SOFT} />
        <text x="100" y="158" textAnchor="middle" fontFamily="var(--font-display)" fontSize="16" fontWeight="700" fill="rgba(236,78,28,0.4)">MUAY THAI</text>
        <text x="42" y="194" fontFamily="var(--font-display)" fontSize="9" fontWeight="600" fill={INK}>Thailand</text>
        <text x="42" y="206" fontFamily="var(--font-mono)" fontSize="8" fill={META}>5-day camp · Body</text>
        <rect className="pm-pulse" x="42" y="212" width="44" height="12" rx="6" fill={SOFT} />
        <text x="64" y="220" textAnchor="middle" fontFamily="var(--font-display)" fontSize="6" fontWeight="600" fill={DEEP}>Popular</text>
      </g>

      {/* retreat card 2 — Padel */}
      <g className="pm-fade pm-d1">
        <rect x="174" y="120" width="132" height="110" rx="7" fill={WHITE} stroke={HAIR} />
        <rect x="182" y="128" width="116" height="50" rx="5" fill={LILAC} />
        <text x="240" y="158" textAnchor="middle" fontFamily="var(--font-display)" fontSize="18" fontWeight="700" fill="rgba(29,28,26,0.2)">PADEL</text>
        <text x="182" y="194" fontFamily="var(--font-display)" fontSize="9" fontWeight="600" fill={INK}>Bali</text>
        <text x="182" y="206" fontFamily="var(--font-mono)" fontSize="8" fill={META}>Camp + stay · Soul</text>
        <rect className="pm-pulse" x="182" y="212" width="56" height="12" rx="6" fill={GAIN_SOFT} style={{ animationDelay: '0.4s' }} />
        <text x="210" y="220" textAnchor="middle" fontFamily="var(--font-display)" fontSize="6" fontWeight="600" fill={GAIN}>Filling up</text>
      </g>

      {/* retreat card 3 — Surf */}
      <g className="pm-fade pm-d2">
        <rect x="314" y="120" width="132" height="110" rx="7" fill={WHITE} stroke={HAIR} />
        <rect x="322" y="128" width="116" height="50" rx="5" fill={SAND} />
        <text x="380" y="158" textAnchor="middle" fontFamily="var(--font-display)" fontSize="18" fontWeight="700" fill="rgba(29,28,26,0.2)">SURF</text>
        <text x="322" y="194" fontFamily="var(--font-display)" fontSize="9" fontWeight="600" fill={INK}>Indonesia</text>
        <text x="322" y="206" fontFamily="var(--font-mono)" fontSize="8" fill={META}>Nomad games · Mind</text>
        <rect className="pm-pulse" x="322" y="212" width="48" height="12" rx="6" fill={SAND} style={{ animationDelay: '0.8s' }} />
        <text x="346" y="220" textAnchor="middle" fontFamily="var(--font-display)" fontSize="6" fontWeight="600" fill={BODY}>New</text>
      </g>
    </svg>
  );
}

const MOCKUPS: Record<ProjectId, () => JSX.Element> = {
  chainshots: ChainShotsMockup,
  supersquad: SuperSquadMockup,
  rivali: RivaliMockup,
  serene: SereneMockup,
  news: NewsMockup,
  rmpd: RmpdMockup,
  epp: EppMockup,
  pune: PuneMockup,
  biniyog: BiniyogMockup,
};

/* =====================================================
   Card
   ===================================================== */

const ICON_TREND = (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m3 17 6-6 4 4 8-8" />
    <path d="M14 7h7v7" />
  </svg>
);

const ICON_DEVICES = (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="4" width="14" height="11" rx="1.5" />
    <path d="M6 19h6" />
    <rect x="17.5" y="8" width="4.5" height="11" rx="1" />
  </svg>
);

function ProjectCard({ p }: { p: Project }) {
  const Mockup = MOCKUPS[p.id];
  return (
    <article className="v3-work-card">
      <div className="v3-work-visual">
        <div className="v3-work-shot">
          <Mockup />
        </div>
      </div>

      <div className="v3-work-body">
        <div className="v3-work-cat">{p.eyebrow}</div>
        <h3 className="v3-h3 v3-work-title">{p.title}</h3>
        <ul className="v3-work-tags">
          {p.chips.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <p className="v3-work-desc">{p.tagline}</p>
        <span className="v3-pill v3-work-metric">
          {ICON_TREND}
          {p.metric}
        </span>

        <div className="v3-work-foot">
          <div className="v3-work-row">
            <span className="v3-pill v3-work-surface">
              {ICON_DEVICES}
              {p.surface}
            </span>
            {p.href ? (
              <a href={p.href} target="_blank" rel="noopener noreferrer" className="v3-link v3-work-live">
                View live{' '}<span className="cta-arrow" aria-hidden="true">→</span>
              </a>
            ) : (
              <span className="v3-work-soon">Coming soon</span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

/* =====================================================
   Section
   ===================================================== */

export function Portfolio() {
  return (
    <section id="work" className="v3-section v3-work">
      <div className="v3-wrap">
        <div className="v3-head">
          <div className="v3-label">Selected work</div>
          <h2 className="v3-h2">
            50+ clients. <br />
            <span className="v3-work-h2-soft">One studio, shipping.</span>
          </h2>
          <p className="v3-lead">
            Fintech, real estate, news, jewellery, ERP, jobs — different problems, the same studio.
          </p>
        </div>

        <div className="v3-work-grid">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.id} p={p} />
          ))}
        </div>

        <div className="v3-work-more">
          <div className="v3-work-more-copy">
            <span className="v3-work-more-num">50+</span>
            <span aria-hidden="true" className="v3-work-more-rule" />
            <div>
              <div className="v3-work-more-title">More projects shipped</div>
              <div className="v3-work-more-text">
                Across fintech, real estate, healthcare, e-commerce &amp; more.
              </div>
            </div>
          </div>
          <a href="#contact" className="btn-pill press v3-btn">
            Start your project <span className="cta-arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Portfolio;
