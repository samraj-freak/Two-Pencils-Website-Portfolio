/**
 * Two Pencils Design Studio — Web Portfolio Catalog
 * Single source of truth for all showcased web projects.
 *
 * NOTE: Projects 04 (StreakBot), 06 (VaultCore Financial), and 08 (Online Voting System)
 * either had truncated URLs in the portfolio PDF or returned 404 during verification.
 * Update `liveUrl` and `status` whenever final production URLs are live.
 */

window.TP_PROJECTS = [
  {
    id: 'indigo-hour',
    num: '01',
    title: 'The Indigo Hour',
    subtitle: 'Scroll-Driven Aviation Storytelling Concept',
    category: 'Interactive Concept',
    filterGroup: 'concept',
    year: '2026',
    status: 'concept',
    statusLabel: 'Live Concept',
    displayUrl: 'indigo-hour.netlify.app',
    liveUrl: 'https://indigo-hour.netlify.app/',
    previewImage: 'assets/previews/indigo-hour.png',
    accent: '#3a2fd6',
    featured: true,
    size: 'wide',
    description:
      'Unofficial animated airline concept tracing Flight 6E from Coimbatore (CJB) to Delhi (DEL) with dawn-to-midnight sky transitions, live cockpit HUD, pullable window shade, animated route map, and departures board.',
    deliverables: ['Motion Direction', 'Canvas Sky Engine', 'Interactive HUD', 'SVG Route Map'],
    stack: ['HTML5 Canvas', 'Scroll Storytelling', 'Interactive 3D Seat Link'],
    challenge:
      'Demonstrate how scroll-driven storytelling and tactile micro-interactions can transform a routine airline booking journey into something unforgettable.',
    approach:
      'Built a continuous animated sky gradient from dawn to midnight, live altitude/heading HUD readouts, an interactive pull-down cabin window shade, SVG flight path tracing from Coimbatore to Delhi, and a flip-style departures board.',
    outcome:
      'A signature showcase piece proving Two Pencils’ craft in interactive creative coding, motion choreography, and responsive web performance.'
  },
  {
    id: 'rasi-fancy',
    num: '02',
    title: 'Rasi Fancy',
    subtitle: 'Boutique Retail & Bridal Accessories Showcase',
    category: 'Retail & Jewellery',
    filterGroup: 'retail',
    year: '2026',
    status: 'live',
    statusLabel: 'Live Deployment',
    displayUrl: 'rasi-fancy.vercel.app',
    liveUrl: 'https://rasi-fancy.vercel.app',
    previewImage: 'assets/previews/rasi-fancy.png',
    accent: '#5b1f2b',
    featured: true,
    size: 'large',
    description:
      'Modern brand & store showcase for a Coimbatore imitation jewellery, bangles, cosmetics, and bridal accessories boutique with collections and store directions.',
    deliverables: ['UI/UX Design', 'Brand Showcase', 'Responsive Web', 'Store Directions'],
    stack: ['Editorial Layout', 'Mobile-First', 'Vercel'],
    challenge:
      'Translate the warmth and elegance of a neighbourhood Coimbatore bridal boutique into a refined online destination that drives footfall and showcase discovery.',
    approach:
      'Crafted a serene warm-cream editorial canvas paired with classic serif typography, deep maroon call-to-action controls, sculptural jewellery imagery, and one-tap store hours and directions.',
    outcome:
      'A poised digital storefront that makes browsing bangles, imitation jewellery, and bridal accessories effortless across mobile and desktop visitors.'
  },
  {
    id: 'solewell-clinical',
    num: '03',
    title: 'SoleWell Clinical',
    subtitle: 'Interactive 3D Diabetic Footwear Experience',
    category: 'Healthcare & MedTech',
    filterGroup: 'health',
    year: '2026',
    status: 'live',
    statusLabel: 'Live Deployment',
    displayUrl: 'solewell.netlify.app',
    liveUrl: 'https://solewell.netlify.app',
    previewImage: 'assets/previews/solewell.png',
    accent: '#0f766e',
    featured: true,
    size: 'large',
    description:
      'Interactive product experience for podiatrist-engineered diabetic footwear featuring scroll-driven 3D anatomy inspection and clinical specifications.',
    deliverables: ['Interactive 3D', 'Scroll Choreography', 'Product UX', 'Clinical Specs'],
    stack: ['Scroll-Scrubbed 3D', 'Clean MedTech UI', 'Netlify'],
    challenge:
      'Communicate complex podiatric engineering and diabetic neuropathy protection to patients and clinicians without overwhelming them with dense medical brochures.',
    approach:
      'Designed an airy clinical ice-blue showcase anchored by a scroll-driven 3D anatomy viewer that lets visitors peel through cushioning, heel stability, and seamless interior layers step by step.',
    outcome:
      'Turns technical footwear specifications into a memorable, trustworthy interactive product inspection experience.'
  },
  {
    id: 'cockraco-restaurant',
    num: '04',
    title: 'Cockraco Restaurant',
    subtitle: 'Upscale Dining, Menu & Reservation Site',
    category: 'Hospitality & Dining',
    filterGroup: 'retail',
    year: '2026',
    status: 'live',
    statusLabel: 'Live Deployment',
    displayUrl: 'cockraco.netlify.app',
    liveUrl: 'https://cockraco.netlify.app',
    previewImage: 'assets/previews/cockraco.png',
    accent: '#b91c1c',
    featured: false,
    size: 'normal',
    description:
      'Upscale dining website featuring signature dish showcases, interactive menu & photo gallery, and online table reservation flows.',
    deliverables: ['Hospitality UI', 'Interactive Menu', 'Photo Gallery', 'Table Booking'],
    stack: ['Dark Editorial UI', 'Reservation Flow', 'Netlify'],
    challenge:
      'Capture the atmospheric warmth of an upscale evening dining room online while making menu browsing and table booking immediate on mobile.',
    approach:
      'Paired moody dark obsidian surfaces with rich food photography, crisp serif headlines, crimson primary buttons, guest rating proof (4.9★), and frictionless direct reservation flows.',
    outcome:
      'Elevated digital first impression designed to convert hungry browsers directly into booked tables.'
  },
  {
    id: 'streakbot-ai',
    num: '05',
    title: 'StreakBot — AI Options Strategy Advisor',
    subtitle: 'Conversational AI for Indian Stock Markets',
    category: 'FinTech & AI',
    filterGroup: 'fintech',
    year: '2026',
    status: 'preview',
    statusLabel: 'UI Preview',
    displayUrl: 'options-trasing-...vercel.app',
    liveUrl: '', // Replace with the full Vercel deployment URL when ready
    previewImage: '', // Uses bespoke faithful UI mockup styled after the portfolio PDF screenshot
    mockupType: 'streakbot',
    accent: '#2563eb',
    featured: false,
    size: 'normal',
    description:
      'Conversational AI assistant for Indian stock markets (Nifty, Bank Nifty, Sensex) that recommends and explains options strategies in plain language.',
    deliverables: ['Conversational UI', 'FinTech UX', 'Market Ticker', 'AI Product Design'],
    stack: ['AI Chat Interface', 'Quick Capital Pills', 'Vercel'],
    challenge:
      'Options strategies intimidate retail traders with dense jargon, Greeks, and confusing payoff tables across Nifty, Bank Nifty, and Sensex.',
    approach:
      'Designed an approachable, distraction-free chat experience with live index status strips, plain-language strategy explanations, sentiment tags, and one-tap capital presets from ₹10,000 to ₹5,00,000.',
    outcome:
      'Makes complex market strategy exploration clear, conversational, and welcoming for everyday retail investors.'
  },
  {
    id: 'brightpath-academy',
    num: '06',
    title: 'BrightPath Academy',
    subtitle: 'Coaching Portal & Course Catalog Platform',
    category: 'EdTech & Coaching',
    filterGroup: 'health',
    year: '2026',
    status: 'live',
    statusLabel: 'Live Deployment',
    displayUrl: 'website-for-academy.vercel.app',
    liveUrl: 'https://website-for-academy.vercel.app',
    previewImage: 'assets/previews/brightpath.png',
    accent: '#2563eb',
    featured: false,
    size: 'normal',
    description:
      'Clean coaching & academy portal with course catalogs, free demo booking, student trust indicators, and instant inquiry channels.',
    deliverables: ['EdTech Web Design', 'Course Catalog', 'Demo Booking', 'Lead Capture'],
    stack: ['Responsive Portal', 'Conversion UX', 'Vercel'],
    challenge:
      'Help prospective students and parents quickly compare coaching batches, verify academy credibility, and book a demo class without friction.',
    approach:
      'Built a crisp, encouraging white-and-cobalt interface highlighting upcoming batch notices, student trust counters (1,000+ students), structured course exploration, and instant chat/inquiry triggers.',
    outcome:
      'Clarifies the academy’s offering immediately and channels intent straight into free demo bookings.'
  },
  {
    id: 'vaultcore-financial',
    num: '07',
    title: 'VaultCore Financial',
    subtitle: 'Digital Banking & Stock Trading Web App',
    category: 'FinTech & Banking',
    filterGroup: 'fintech',
    year: '2026',
    status: 'preview',
    statusLabel: 'UI Preview',
    displayUrl: 'vaultcore-s8w0.netlify.app',
    liveUrl: '', // Previous Netlify URL returned 404 during audit; update when redeployed
    previewImage: '', // Uses bespoke dark glassmorphic UI mockup styled after the portfolio PDF screenshot
    mockupType: 'vaultcore',
    accent: '#4f46e5',
    featured: false,
    size: 'normal',
    description:
      'Secure digital banking and stock trading web application featuring account authentication, double-entry ledger, trading workflows, and PDF statements.',
    deliverables: ['Full-Stack Web App', 'Auth Interface', 'Double-Entry Ledger', 'PDF Statements'],
    stack: ['Banking UI', 'Trading Workflows', 'Netlify'],
    challenge:
      'Deliver institutional-feeling trust and visual clarity for a full-stack digital banking and equity trading platform handling sensitive financial workflows.',
    approach:
      'Created a sleek deep-navy interface with glassmorphic authentication panels, crisp high-contrast form fields, structured ledger architecture, and downloadable PDF statement generation.',
    outcome:
      'A cohesive, modern banking application blueprint spanning login security through daily trade tracking.'
  },
  {
    id: 'hivalue-consulting',
    num: '08',
    title: 'HiValue Consulting',
    subtitle: 'Executive U.S. SALT Advisory B2B Website',
    category: 'B2B & Tax Advisory',
    filterGroup: 'b2b',
    year: '2026',
    status: 'live',
    statusLabel: 'Live Deployment',
    displayUrl: 'www.hivalue.org',
    liveUrl: 'https://www.hivalue.org',
    previewImage: 'assets/previews/hivalue.png',
    accent: '#334155',
    featured: false,
    size: 'normal',
    description:
      'Executive B2B website for a U.S. State & Local Tax (SALT) research and white-label sales tax compliance advisory firm serving CPA practices.',
    deliverables: ['B2B Web Strategy', 'Executive Editorial UI', 'Service Architecture', 'CPA Lead Flow'],
    stack: ['Custom Domain', 'Editorial Serif', 'Production Web'],
    challenge:
      'Position an India-delivered U.S. State & Local Tax advisory firm with the authority, confidentiality, and polish expected by American CPA partners.',
    approach:
      'Combined serene architectural photography with dignified serif headlines, disciplined navigation, restrained scrim overlays, and clear engagement pathways covering services, methodology, and insights.',
    outcome:
      'Establishes instant international executive credibility for CPA firms seeking reliable white-label SALT research support.'
  },
  {
    id: 'online-voting-system',
    num: '09',
    title: 'Online Voting System',
    subtitle: 'Streamlined Digital Ballot & Election App',
    category: 'Web Application',
    filterGroup: 'b2b',
    year: '2026',
    status: 'preview',
    statusLabel: 'Demo Concept',
    displayUrl: 'online-voting-system-iefv.netlify.app',
    liveUrl: '', // PDF noted deployment returned 404; add updated deployment link here when active
    previewImage: '', // Uses bespoke ballot & election management UI mockup
    mockupType: 'voting',
    accent: '#e07a5f',
    featured: false,
    size: 'normal',
    description:
      'Digital voting web application built for streamlined online ballot casting and election management.',
    deliverables: ['Web Application', 'Ballot UX', 'Voter Verification', 'Results Dashboard'],
    stack: ['Clean App UI', 'Responsive Flow', 'Election Logic'],
    challenge:
      'Replace clunky paper or spreadsheet polls with a calm, unambiguous digital ballot workflow that reduces voter error and simplifies election tracking.',
    approach:
      'Structured clear candidate selection states, step-by-step confirmation checks, accessible contrast, and real-time turnout monitoring in a minimalist web application interface.',
    outcome:
      'A focused, intuitive election management foundation suitable for campus, community, and organizational voting.'
  }
];

window.TP_FILTERS = [
  { id: 'all', label: 'All Works' },
  { id: 'retail', label: 'Retail & Hospitality' },
  { id: 'fintech', label: 'FinTech & AI' },
  { id: 'health', label: 'Health & EdTech' },
  { id: 'b2b', label: 'B2B & Web Apps' },
  { id: 'concept', label: 'Interactive Concepts' }
];
