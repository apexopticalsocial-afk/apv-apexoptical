import { useState, type FormEvent } from 'react';
import { SmartArtwork } from '../components/EmblemArtwork';

const HERO_EMBLEM_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCF0s58Tjqis96MDFQTVL69fDpi7rw9TfFDtGeM3d8oTcIwnT77rfgLIVHFqOhGLR0WSe3dxXE_aPliwroc6Ep2J0OqRyu6R4W74wXNgkdIAsj63kyd9nArGJ6SDVVa_q26suWHr5AQcEo4TPBBLS8IPN5rayN4uc-4-hiHdwFzpBAyl1qhVGeiG5dVmcq4jIEBQYX1LceclCydLXVyuB4xYKkKIvXzHmmogrWjLjWxWRd2i2YpsMA28hW7';

const PACKAGE_OPTIONS = [
  {
    value: 'Starter Website Design (from R3,500)',
    title: 'Starter Website Design',
    subtitle: 'Starting from R3,500',
    subtitleClass: 'text-apex-cyan tabular-nums',
  },
  {
    value: 'Shopify Store Setup & Launch (from R7,500)',
    title: 'Shopify Store Setup & Launch',
    subtitle: 'Starting from R7,500',
    subtitleClass: 'text-apex-pink tabular-nums',
  },
  {
    value: 'Website + E-Commerce Growth Package (Custom Quote)',
    title: 'Website + E-Commerce Growth',
    subtitle: 'Custom quote',
    subtitleClass: 'text-apex-pink',
  },
  {
    value: 'Not sure yet—recommend what fits best',
    title: 'Not sure yet',
    subtitle: 'Recommend what fits best',
    subtitleClass: 'text-on-surface-variant',
  },
];

const ADDON_ITEMS = [
  {
    id: 'Extra Pages or Product Uploads',
    checkboxLabel: 'Extra Pages / Product Uploads',
    cardTitle: 'Extra Pages or Product Uploads',
    description: 'Need more than 5 pages or 20 products? Let us know your volume for a quick add-on rate.',
    icon: 'add_box',
    iconColorClass: 'text-apex-cyan',
    hoverBorderClass: 'hover:border-apex-cyan',
  },
  {
    id: 'Basic Copywriting',
    checkboxLabel: 'Basic Copywriting',
    cardTitle: 'Basic Copywriting',
    description: 'Don’t have your text ready? Share a quick brief and we’ll draft clear, engaging website copy for you.',
    icon: 'edit_note',
    iconColorClass: 'text-apex-pink',
    hoverBorderClass: 'hover:border-apex-magenta',
  },
  {
    id: 'Domain & Business Email Setup',
    checkboxLabel: 'Domain & Email Setup',
    cardTitle: 'Domain & Email Setup',
    description: 'Need help registering your domain and setting up business email (e.g., hello@yourdomain.co.za)?',
    icon: 'language',
    iconColorClass: 'text-tertiary',
    hoverBorderClass: 'hover:border-apex-cyan',
  },
];

const ASSETS_READY_OPTIONS = [
  'Logo',
  'Brand colours & fonts',
  'Photos / product images',
  'Written text ready',
];

const HELP_NEEDED_OPTIONS = [
  'Copywriting',
  'Image sourcing',
  'Domain & email setup',
];

const FEATURE_OPTIONS = [
  'Quote / Order Form',
  'WhatsApp Chat',
  'PayFast / Yoco / Paystack',
  'Courier / Shipping Zones',
  'Product Reviews',
  'Email Pop-ups',
];

export function WebServicesPage() {
  const [clientName, setClientName] = useState('');
  const [clientContact, setClientContact] = useState('');
  const [q1BusinessGoal, setQ1BusinessGoal] = useState('');
  const [selectedPackage, setSelectedPackage] = useState('Shopify Store Setup & Launch (from R7,500)');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [q3PagesProducts, setQ3PagesProducts] = useState('');
  const [assetsReady, setAssetsReady] = useState<string[]>([]);
  const [helpNeeded, setHelpNeeded] = useState<string[]>([]);
  const [q4AssetNotes, setQ4AssetNotes] = useState('');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [q5OtherFeatures, setQ5OtherFeatures] = useState('');
  const [q6LookFeel, setQ6LookFeel] = useState('');
  const [q7TimelineBudget, setQ7TimelineBudget] = useState('');
  const [formError, setFormError] = useState(false);
  const [briefOutput, setBriefOutput] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [copied, setCopied] = useState(false);

  const selectPackage = (pkgValue: string) => {
    setSelectedPackage(pkgValue);
    const intake = document.getElementById('intake');
    if (intake) {
      intake.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleItem = (list: string[], setList: (next: string[]) => void, value: string) => {
    if (list.includes(value)) {
      setList(list.filter((item) => item !== value));
    } else {
      setList([...list, value]);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const name = clientName.trim();
    const contact = clientContact.trim();
    const goal = q1BusinessGoal.trim();

    if (!name || !contact || !goal) {
      setFormError(true);
      return;
    }

    setFormError(false);

    const pages = q3PagesProducts.trim() || 'Not specified';
    const features = [...selectedFeatures];
    const otherFeatures = q5OtherFeatures.trim();
    if (otherFeatures) features.push(otherFeatures);
    const timeline = q7TimelineBudget.trim() || 'Not specified';

    const briefLines = [
      'APEX VISION STUDIO — PROJECT BRIEF',
      `Client: ${name} (${contact})`,
      `Package: ${selectedPackage || 'Not specified'}`,
      `Add-Ons: ${selectedAddons.length ? selectedAddons.join(', ') : 'None'}`,
      `Business & Goal: ${goal}`,
      `Pages / Products: ${pages}`,
      `Features: ${features.length ? features.join(', ') : 'Standard'}`,
      `Timeline & Budget: ${timeline}`,
    ];

    setBriefOutput(briefLines.join('\n'));
    setShowConfirmation(true);
  };

  const copyBrief = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(briefOutput).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main id="top" className="flex-1">
      {/* 2-Column Hero Section */}
      <section className="relative overflow-hidden circuit-grid pt-2xl pb-3xl border-b border-outline-variant">
        {/* Ambient Radial Glows */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-1/4 right-12 w-96 h-96 rounded-full bg-apex-cobalt opacity-20 blur-3xl" />
          <div className="absolute bottom-8 right-1/4 w-80 h-80 rounded-full bg-apex-magenta opacity-15 blur-3xl" />
          <div className="absolute -top-16 -left-16 w-80 h-80 rounded-full bg-apex-cyan opacity-10 blur-3xl" />
        </div>

        <div className="relative max-w-6xl mx-auto px-md sm:px-lg lg:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl lg:gap-xl items-center">
            {/* Left Column: Editorial Copy & Gradient CTA */}
            <div className="lg:col-span-6 flex flex-col items-start gap-lg">
              <span
                data-component-id="typography-label"
                data-component-type="typography"
                data-component-variant="label"
                data-design-text-token="label-sm"
                className="font-label text-label-sm uppercase text-apex-cyan"
              >
                APEX VISION STUDIO
              </span>

              <h1
                data-component-id="typography-display"
                data-component-type="typography"
                data-component-variant="display"
                data-design-text-token="display-lg"
                className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance"
              >
                Precision Web Design <span className="text-apex-cyan">&amp; Shopify Stores.</span>
              </h1>

              <p className="font-headline text-headline-md text-apex-pink" data-design-text-token="headline-md">
                Built with vision. Engineered to convert.
              </p>

              <p
                data-component-id="typography-body"
                data-component-type="typography"
                data-component-variant="body"
                data-design-text-token="body-lg"
                className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty"
              >
                Custom web design, fast Shopify setups, and scalable digital solutions for South African brands. Transparent once-off starter packages or tailored quotes within 24 hours.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-md w-full sm:w-auto">
                <a
                  href="#intake"
                  data-component-id="button-primary"
                  data-component-type="button"
                  data-component-variant="primary"
                  className="btn-apex-gradient inline-flex items-center justify-center gap-sm px-xl py-md rounded-md text-surface-dim font-label text-label-lg transition-transform duration-state-change hover:-translate-y-0.5"
                >
                  <span data-design-text-token="label-lg">Start Your Project</span>
                  <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
                </a>

                <a
                  href="#services"
                  className="inline-flex items-center justify-center px-lg py-md rounded-md bg-surface-container-high text-on-surface border border-outline-variant font-label text-label-lg hover:border-apex-cyan hover:text-apex-cyan transition-colors duration-state-change"
                >
                  <span data-design-text-token="label-lg">View Web Services</span>
                </a>

                <a
                  href="#addons"
                  data-component-id="button-with-icon"
                  data-component-type="button"
                  data-component-variant="with-icon"
                  className="inline-flex items-center justify-center gap-sm px-lg py-md rounded-md bg-surface-container-low text-apex-cyan border border-apex-cyan font-label text-label-lg hover:bg-primary-container hover:text-on-primary-container transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">bolt</span>
                  <span data-design-text-token="label-lg">Explore Add-Ons</span>
                </a>
              </div>

              {/* Quick Trust Pills */}
              <div className="pt-lg border-t border-outline-variant w-full flex flex-wrap gap-x-xl gap-y-sm font-body text-body-sm text-on-surface-variant">
                <div className="flex items-center gap-sm">
                  <span className="w-2 h-2 rounded-full bg-apex-cyan" aria-hidden="true" />
                  <span className="tabular-nums" data-design-text-token="body-sm">Starter Sites from R3,500</span>
                </div>
                <div className="flex items-center gap-sm">
                  <span className="w-2 h-2 rounded-full bg-apex-magenta" aria-hidden="true" />
                  <span className="tabular-nums" data-design-text-token="body-sm">Shopify Launch from R7,500</span>
                </div>
                <div className="flex items-center gap-sm">
                  <span className="w-2 h-2 rounded-full bg-tertiary" aria-hidden="true" />
                  <span data-design-text-token="body-sm">PayFast, Yoco &amp; Paystack Ready</span>
                </div>
              </div>
            </div>

            {/* Right Column: Glowing Geometric Motifs, Emblem & Floating UI Widgets */}
            <div className="lg:col-span-6 relative flex items-center justify-center min-h-[380px] sm:min-h-[440px]">
              {/* Decorative Circuit Trace SVG Lines & Sparkles */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 520 460" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M110 135 H155 L185 165" stroke="rgba(6,240,216,0.38)" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M410 165 L370 195 H345" stroke="rgba(236,72,153,0.42)" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M130 335 H175 L200 310" stroke="rgba(124,58,237,0.42)" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M395 310 H360 L335 285" stroke="rgba(6,240,216,0.38)" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M210 55 L213 63 L221 66 L213 69 L210 77 L207 69 L199 66 L207 63 Z" fill="#06F0D8" opacity="0.9" />
                <path d="M88 232 L91 240 L99 243 L91 246 L88 254 L85 246 L77 243 L85 240 Z" fill="#EC4899" opacity="0.9" />
                <path d="M452 272 L455 279 L462 282 L455 285 L452 292 L449 285 L442 282 L449 279 Z" fill="#CAD5FF" opacity="0.9" />
                <rect x="336" y="64" width="12" height="12" rx="2" stroke="#EC4899" strokeWidth="1.5" opacity="0.7" />
                <rect x="82" y="274" width="12" height="12" rx="2" stroke="#06F0D8" strokeWidth="1.5" opacity="0.7" />
              </svg>

              {/* Floating Code Badge Left */}
              <div className="hidden sm:flex items-center gap-xs absolute top-6 left-16 px-md py-sm rounded-md bg-surface-container-high border border-outline-variant shadow-lg animate-float-slow">
                <span className="font-mono text-mono-sm text-apex-cyan">{'{'}</span>
                <span className="font-mono text-mono-sm text-tertiary">/</span>
                <span className="font-mono text-mono-sm text-secondary">{'}'}</span>
              </div>

              {/* Floating Code Badge Right */}
              <div className="hidden sm:flex items-center gap-xs absolute top-8 right-12 px-md py-sm rounded-md bg-surface-container-high border border-outline-variant shadow-lg animate-float-delayed">
                <span className="font-mono text-mono-sm text-apex-cyan">&lt;/&gt;</span>
              </div>

              {/* Floating Mid-Left CSS Card */}
              <div className="hidden sm:flex flex-col gap-xs absolute top-28 left-2 w-28 p-sm rounded-md bg-surface-container-high border border-outline-variant shadow-xl animate-float-delayed">
                <span className="font-mono text-mono-sm text-on-surface-variant">&lt;CSS&gt;</span>
                <div className="h-1.5 w-16 rounded-full bg-apex-cyan" />
                <div className="h-1.5 w-20 rounded-full bg-apex-cobalt" />
                <div className="h-1.5 w-12 rounded-full bg-apex-magenta" />
              </div>

              {/* Floating Top-Right Code Editor Card */}
              <div className="hidden sm:flex flex-col gap-sm absolute top-24 right-2 w-36 p-md rounded-md bg-surface-container-high border border-outline-variant shadow-xl animate-float-slow">
                <div className="flex items-center gap-xs">
                  <span className="w-2 h-2 rounded-full bg-apex-magenta" />
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span className="w-2 h-2 rounded-full bg-apex-cyan" />
                </div>
                <div className="flex flex-col gap-xs">
                  <div className="h-1.5 w-20 rounded-full bg-apex-cyan" />
                  <div className="h-1.5 w-24 rounded-full bg-outline" />
                  <div className="h-1.5 w-20 rounded-full bg-apex-magenta" />
                </div>
              </div>

              {/* Central Apex Vision Studio Emblem Card */}
              <div className="relative z-10 w-64 sm:w-80 h-64 sm:h-80 rounded-xl p-sm bg-gradient-to-br from-apex-cyan via-apex-cobalt to-apex-magenta shadow-2xl">
                <SmartArtwork
                  src={HERO_EMBLEM_URL}
                  alt="Apex Vision Studio geometric prism and optical aperture emblem"
                  variant="apex-emblem"
                  className="w-full h-full object-cover rounded-lg bg-surface-container-lowest"
                />
              </div>

              {/* Floating Bottom-Left Wireframe UI Window */}
              <div className="hidden sm:flex flex-col gap-sm absolute bottom-8 left-4 w-36 p-md rounded-md bg-surface-container-high border border-outline-variant shadow-xl animate-float-slow">
                <div className="flex items-center gap-xs">
                  <span className="w-2 h-2 rounded-full bg-apex-magenta" />
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span className="w-2 h-2 rounded-full bg-apex-cyan" />
                </div>
                <div className="grid grid-cols-2 gap-xs">
                  <div className="h-8 rounded-sm border border-apex-cyan bg-surface-container-lowest" />
                  <div className="flex flex-col justify-center gap-xs">
                    <div className="h-1.5 w-full rounded-full bg-outline" />
                    <div className="h-2 w-10 rounded-full bg-apex-cobalt" />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-xs">
                  <div className="h-2 rounded-sm bg-apex-cyan" />
                  <div className="h-2 rounded-sm bg-apex-violet" />
                  <div className="h-2 rounded-sm bg-apex-magenta" />
                </div>
              </div>

              {/* Floating Bottom-Right Analytics Bars */}
              <div className="hidden sm:flex items-end gap-xs px-md py-sm rounded-md bg-surface-container-high border border-outline-variant shadow-lg absolute bottom-4 right-10 animate-float-delayed" aria-hidden="true">
                <span className="w-2 h-3 rounded-t-sm bg-apex-cobalt" />
                <span className="w-2 h-5 rounded-t-sm bg-apex-violet" />
                <span className="w-2 h-4 rounded-t-sm bg-apex-magenta" />
                <span className="w-2 h-7 rounded-t-sm bg-apex-cyan" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Packages & Pricing Section */}
      <section id="services" className="py-3xl max-w-6xl mx-auto px-md sm:px-lg lg:px-xl">
        <div className="text-center max-w-3xl mx-auto mb-2xl flex flex-col items-center gap-md">
          <span className="font-label text-label-sm uppercase text-apex-cyan" data-design-text-token="label-sm">
            SERVICES &amp; PACKAGES
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance" data-design-text-token="headline-lg">
            Simple Starting Packages or Custom Builds
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty" data-design-text-token="body-lg">
            Choose a clear once-off starter package to launch fast, or send your requirements for a tailored e-commerce quote.
          </p>
        </div>

        {/* 3 Package Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-xl items-stretch">
          {/* Card 1: Starter Website Design */}
          <article
            data-component-id="card-action"
            data-component-type="card"
            data-component-variant="action"
            className="studio-card rounded-lg border border-outline-variant p-xl flex flex-col justify-between gap-lg hover:border-apex-cyan transition-colors duration-state-change h-full"
          >
            <div className="flex flex-col gap-md">
              <div className="flex items-center justify-between gap-sm">
                <span className="inline-block px-md py-xs rounded-full bg-surface-container-high border border-outline-variant text-on-surface-variant font-label text-label-sm" data-design-text-token="label-sm">
                  Service &amp; Portfolio Sites
                </span>
              </div>

              <h3 className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">
                Starter Website Design
              </h3>

              <div className="flex items-baseline gap-sm flex-wrap">
                <span className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">Starting from</span>
                <span className="font-display text-headline-lg-mobile text-apex-cyan tabular-nums" data-design-text-token="headline-lg-mobile">R3,500</span>
                <span className="px-sm py-xs rounded-sm bg-surface-container-lowest border border-apex-cyan text-apex-cyan font-label text-label-sm" data-design-text-token="label-sm">once-off</span>
              </div>

              <p className="font-body text-body-md text-on-surface-variant" data-design-text-token="body-md">
                <strong className="text-on-surface">Best for:</strong> Service providers, portfolios, and small businesses needing a credible online presence fast.
              </p>

              <hr className="border-outline-variant" />

              <p className="font-label text-label-sm uppercase text-apex-pink" data-design-text-token="label-sm">What’s included:</p>
              <ul className="flex flex-col gap-md font-body text-body-sm text-on-surface-variant">
                <li className="flex items-start gap-sm">
                  <span className="material-symbols-outlined text-apex-cyan shrink-0" aria-hidden="true">check_circle</span>
                  <span data-design-text-token="body-sm"><strong className="text-on-surface">Custom Layout &amp; Styling:</strong> Up to 5 core pages tailored to your brand colors and imagery.</span>
                </li>
                <li className="flex items-start gap-sm">
                  <span className="material-symbols-outlined text-apex-cyan shrink-0" aria-hidden="true">check_circle</span>
                  <span data-design-text-token="body-sm"><strong className="text-on-surface">Mobile-First Design:</strong> Responsive across desktop, tablet, and smartphone screens.</span>
                </li>
                <li className="flex items-start gap-sm">
                  <span className="material-symbols-outlined text-apex-cyan shrink-0" aria-hidden="true">check_circle</span>
                  <span data-design-text-token="body-sm"><strong className="text-on-surface">Lead Capture:</strong> Contact forms, clickable phone/email/WhatsApp links, and social integration.</span>
                </li>
                <li className="flex items-start gap-sm">
                  <span className="material-symbols-outlined text-apex-cyan shrink-0" aria-hidden="true">check_circle</span>
                  <span data-design-text-token="body-sm"><strong className="text-on-surface">Foundational SEO:</strong> Page titles, meta descriptions, image alt text, and clean URLs.</span>
                </li>
                <li className="flex items-start gap-sm">
                  <span className="material-symbols-outlined text-apex-cyan shrink-0" aria-hidden="true">check_circle</span>
                  <span data-design-text-token="body-sm"><strong className="text-on-surface">Launch &amp; Handover:</strong> Domain connection, SSL setup, and a walkthrough video for basic edits.</span>
                </li>
              </ul>
            </div>

            <footer>
              <button
                type="button"
                onClick={() => selectPackage('Starter Website Design (from R3,500)')}
                className="w-full py-md px-lg rounded-md bg-surface-container-lowest text-on-surface border border-apex-cyan font-label text-label-lg hover:bg-primary-container hover:text-on-primary-container transition-colors duration-state-change cursor-pointer"
              >
                <span data-design-text-token="label-lg">Select Starter Website</span>
              </button>
            </footer>
          </article>

          {/* Card 2: Shopify Store Setup & Launch (Featured) */}
          <article
            data-component-id="card-action"
            data-component-type="card"
            data-component-variant="action"
            className="studio-card-featured rounded-lg border-2 border-apex-cyan p-xl relative flex flex-col justify-between gap-lg h-full"
          >
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
              <span className="inline-flex items-center px-md py-xs rounded-full bg-gradient-to-r from-apex-cyan via-tertiary to-apex-pink text-surface-dim font-label text-label-sm uppercase shadow-lg" data-design-text-token="label-sm">
                Most Popular
              </span>
            </div>

            <div className="flex flex-col gap-md pt-xs">
              <div className="flex items-center justify-between gap-sm">
                <span className="inline-block px-md py-xs rounded-full bg-surface-container-lowest border border-apex-cyan text-apex-cyan font-label text-label-sm" data-design-text-token="label-sm">
                  Online Store Launch
                </span>
              </div>

              <h3 className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">
                Shopify Store Setup &amp; Launch
              </h3>

              <div className="flex items-baseline gap-sm flex-wrap">
                <span className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">Starting from</span>
                <span className="font-display text-headline-lg-mobile text-apex-pink tabular-nums" data-design-text-token="headline-lg-mobile">R7,500</span>
                <span className="px-sm py-xs rounded-sm bg-surface-container-lowest border border-apex-magenta text-apex-pink font-label text-label-sm" data-design-text-token="label-sm">once-off</span>
              </div>
              <p className="font-body text-body-sm text-outline" data-design-text-token="body-sm">
                Excludes Shopify subscription &amp; paid theme/app fees.
              </p>

              <p className="font-body text-body-md text-on-surface-variant" data-design-text-token="body-md">
                <strong className="text-on-surface">Best for:</strong> Product-based businesses ready to sell online with a trustworthy checkout experience.
              </p>

              <hr className="border-outline-variant" />

              <p className="font-label text-label-sm uppercase text-apex-cyan" data-design-text-token="label-sm">What’s included:</p>
              <ul className="flex flex-col gap-md font-body text-body-sm text-on-surface-variant">
                <li className="flex items-start gap-sm">
                  <span className="material-symbols-outlined text-apex-pink shrink-0" aria-hidden="true">check_circle</span>
                  <span data-design-text-token="body-sm"><strong className="text-on-surface">Storefront Theme Setup:</strong> Conversion-focused Shopify theme aligned with your brand identity.</span>
                </li>
                <li className="flex items-start gap-sm">
                  <span className="material-symbols-outlined text-apex-pink shrink-0" aria-hidden="true">check_circle</span>
                  <span data-design-text-token="body-sm"><strong className="text-on-surface">Core Pages &amp; Navigation:</strong> Homepage, Catalog, About, Contact, and policy pages.</span>
                </li>
                <li className="flex items-start gap-sm">
                  <span className="material-symbols-outlined text-apex-pink shrink-0" aria-hidden="true">check_circle</span>
                  <span data-design-text-token="body-sm"><strong className="text-on-surface">Product &amp; Collection Upload:</strong> Up to 20 products with variants, pricing, and logical collections.</span>
                </li>
                <li className="flex items-start gap-sm">
                  <span className="material-symbols-outlined text-apex-pink shrink-0" aria-hidden="true">check_circle</span>
                  <span data-design-text-token="body-sm"><strong className="text-on-surface">Payments &amp; Shipping:</strong> PayFast, Yoco, Paystack, or PayPal plus shipping zones and tax setup.</span>
                </li>
                <li className="flex items-start gap-sm">
                  <span className="material-symbols-outlined text-apex-pink shrink-0" aria-hidden="true">check_circle</span>
                  <span data-design-text-token="body-sm"><strong className="text-on-surface">Pre-Launch Testing:</strong> End-to-end test orders plus a handover guide for daily order management.</span>
                </li>
              </ul>
            </div>

            <footer>
              <button
                type="button"
                onClick={() => selectPackage('Shopify Store Setup & Launch (from R7,500)')}
                className="btn-apex-gradient w-full py-md px-lg rounded-md text-surface-dim font-label text-label-lg cursor-pointer"
              >
                <span data-design-text-token="label-lg">Select Shopify Setup</span>
              </button>
            </footer>
          </article>

          {/* Card 3: Website + E-Commerce Growth Package */}
          <article
            data-component-id="card-action"
            data-component-type="card"
            data-component-variant="action"
            className="studio-card rounded-lg border border-outline-variant p-xl flex flex-col justify-between gap-lg hover:border-apex-magenta transition-colors duration-state-change h-full"
          >
            <div className="flex flex-col gap-md">
              <div className="flex items-center justify-between gap-sm">
                <span className="inline-block px-md py-xs rounded-full bg-surface-container-lowest border border-apex-magenta text-apex-pink font-label text-label-sm" data-design-text-token="label-sm">
                  Full Storefront &amp; Scaling
                </span>
              </div>

              <h3 className="font-headline font-bold text-body-lg text-on-surface" data-design-text-token="body-lg">
                Website + E-Commerce Growth
              </h3>

              <div className="flex flex-col gap-xs">
                <span className="font-display text-headline-lg-mobile text-on-surface" data-design-text-token="headline-lg-mobile">Custom Quote</span>
                <span className="font-label text-label-sm text-apex-cyan" data-design-text-token="label-sm">Tailored to your product count &amp; integrations</span>
              </div>

              <p className="font-body text-body-md text-on-surface-variant" data-design-text-token="body-md">
                <strong className="text-on-surface">Best for:</strong> Brands wanting a complete digital storefront with extra polish, copy support, and marketing apps.
              </p>

              <hr className="border-outline-variant" />

              <p className="font-label text-label-sm uppercase text-apex-pink" data-design-text-token="label-sm">What’s included:</p>
              <ul className="flex flex-col gap-md font-body text-body-sm text-on-surface-variant">
                <li className="flex items-start gap-sm">
                  <span className="material-symbols-outlined text-apex-cyan shrink-0" aria-hidden="true">check_circle</span>
                  <span data-design-text-token="body-sm">Everything in the <strong className="text-on-surface">Shopify Store Setup &amp; Launch</strong> package</span>
                </li>
                <li className="flex items-start gap-sm">
                  <span className="material-symbols-outlined text-apex-cyan shrink-0" aria-hidden="true">check_circle</span>
                  <span data-design-text-token="body-sm"><strong className="text-on-surface">Expanded Catalog:</strong> 50+ products uploaded and categorized</span>
                </li>
                <li className="flex items-start gap-sm">
                  <span className="material-symbols-outlined text-apex-cyan shrink-0" aria-hidden="true">check_circle</span>
                  <span data-design-text-token="body-sm"><strong className="text-on-surface">Essential App Integrations:</strong> Newsletter pop-ups, product reviews, and social feeds</span>
                </li>
                <li className="flex items-start gap-sm">
                  <span className="material-symbols-outlined text-apex-cyan shrink-0" aria-hidden="true">check_circle</span>
                  <span data-design-text-token="body-sm"><strong className="text-on-surface">On-Page Copy Polish:</strong> Light editing of headlines and product descriptions for conversions</span>
                </li>
                <li className="flex items-start gap-sm">
                  <span className="material-symbols-outlined text-apex-cyan shrink-0" aria-hidden="true">check_circle</span>
                  <span data-design-text-token="body-sm"><strong className="text-on-surface">2 Revision Rounds &amp; 14-Day Support:</strong> Peace of mind while taking first live orders</span>
                </li>
              </ul>
            </div>

            <footer>
              <button
                type="button"
                onClick={() => selectPackage('Website + E-Commerce Growth Package (Custom Quote)')}
                className="w-full py-md px-lg rounded-md bg-surface-container-lowest text-on-surface border border-apex-magenta font-label text-label-lg hover:bg-secondary-container hover:text-on-secondary-container transition-colors duration-state-change cursor-pointer"
              >
                <span data-design-text-token="label-lg">Request Custom Quote</span>
              </button>
            </footer>
          </article>
        </div>

        {/* Optional Add-Ons Section (Interactive Toggleable Cards) */}
        <div id="addons" className="mt-2xl studio-card rounded-lg border border-outline-variant p-xl sm:p-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-md pb-lg border-b border-outline-variant">
            <div className="flex flex-col gap-xs">
              <span className="font-label text-label-sm uppercase text-apex-pink" data-design-text-token="label-sm">
                Flexible Extras • Click to Add to Quote
              </span>
              <h3 className="font-headline text-headline-md text-on-surface" data-design-text-token="headline-md">
                Optional Add-Ons
              </h3>
            </div>
            <span className="inline-flex items-center self-start sm:self-center px-md py-sm rounded-full bg-surface-container-lowest text-apex-cyan border border-apex-cyan font-label text-label-sm" data-design-text-token="label-sm">
              Quoted on Request
            </span>
          </div>

          <div className="mt-lg grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
            {ADDON_ITEMS.map((addon) => {
              const isSelected = selectedAddons.includes(addon.id);
              return (
                <button
                  key={addon.id}
                  type="button"
                  data-addon={addon.id}
                  data-selected={isSelected ? 'true' : 'false'}
                  data-component-id="card-interactive-2"
                  data-component-type="card"
                  data-component-variant="interactive"
                  onClick={() => toggleItem(selectedAddons, setSelectedAddons, addon.id)}
                  className={`addon-toggle-card text-left p-lg rounded-md border ${
                    isSelected
                      ? 'border-apex-cyan bg-surface-container-high'
                      : `border-outline-variant bg-surface-container-lowest ${addon.hoverBorderClass}`
                  } transition-colors duration-state-change cursor-pointer flex flex-col gap-sm h-full`}
                >
                  <div className="flex items-center justify-between gap-sm w-full">
                    <div className={`w-10 h-10 rounded-md bg-surface-container-high ${addon.iconColorClass} flex items-center justify-center`}>
                      <span className="material-symbols-outlined" aria-hidden="true">{addon.icon}</span>
                    </div>
                    <span
                      className={`addon-status font-label text-label-sm px-md py-xs rounded-full ${
                        isSelected
                          ? 'bg-primary-container text-on-primary-container'
                          : 'bg-surface-container-high text-on-surface-variant'
                      }`}
                      data-design-text-token="label-sm"
                    >
                      {isSelected ? 'Added to Quote' : '+ Add to Quote'}
                    </span>
                  </div>
                  <h4 className="font-label text-label-lg text-on-surface" data-design-text-token="label-lg">
                    {addon.cardTitle}
                  </h4>
                  <p className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                    {addon.id === 'Domain & Business Email Setup' ? (
                      <>
                        Need help registering your domain and setting up business email (e.g.,{' '}
                        <span className="text-apex-cyan">hello@yourdomain.co.za</span>)?
                      </>
                    ) : (
                      addon.description
                    )}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive 7-Step Project & Quote Intake Questionnaire */}
      <section id="intake" className="relative py-3xl circuit-grid border-t border-outline-variant bg-surface-dim">
        <div className="relative max-w-4xl mx-auto px-md sm:px-lg lg:px-xl">
          <div className="text-center mb-2xl flex flex-col items-center gap-md">
            <span className="font-label text-label-sm uppercase text-apex-pink" data-design-text-token="label-sm">
              START YOUR PROJECT
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance" data-design-text-token="headline-lg">
              Project &amp; Quote Intake Questionnaire
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant max-w-2xl text-pretty" data-design-text-token="body-lg">
              Share quick answers below with your preferred package and add-ons, and we’ll reply within <strong className="text-apex-cyan">24 hours</strong>.
            </p>
          </div>

          {/* Dark Studio Console Form Card */}
          <div className="studio-card rounded-lg border border-outline-variant p-lg sm:p-2xl">
            {/* Top Console Bar */}
            <div className="flex items-center justify-between pb-md mb-xl border-b border-outline-variant">
              <div className="flex items-center gap-sm" aria-hidden="true">
                <span className="w-3 h-3 rounded-full bg-apex-magenta" />
                <span className="w-3 h-3 rounded-full bg-primary" />
                <span className="w-3 h-3 rounded-full bg-apex-cyan" />
              </div>
              <span className="font-label text-label-sm text-apex-cyan bg-surface-container-lowest border border-apex-cyan px-md py-xs rounded-full" data-design-text-token="label-sm">
                24h Turnaround
              </span>
            </div>

            {!showConfirmation ? (
              <form id="quoteForm" className="flex flex-col gap-xl" onSubmit={handleSubmit} noValidate>
                {/* Contact Info */}
                <div className="bg-surface-container-lowest p-lg rounded-md border border-outline-variant flex flex-col gap-md">
                  <h3 className="font-label text-label-sm uppercase text-apex-cyan" data-design-text-token="label-sm">
                    Your Contact Details
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                    <label
                      data-component-id="input-field-text"
                      data-component-type="input-field"
                      data-component-variant="text"
                      className="flex flex-col gap-xs"
                    >
                      <span className="font-label text-label-lg text-on-surface" data-design-text-token="label-lg">
                        Your Name <span className="text-apex-pink">*</span>
                      </span>
                      <input
                        type="text"
                        id="clientName"
                        name="clientName"
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="e.g., Thabo Mokoena"
                        className="w-full px-md py-md rounded-md border border-outline-variant bg-surface-container-high text-on-surface placeholder-outline font-body text-body-md focus:outline-none focus:ring-2 focus:ring-apex-cyan focus:border-apex-cyan"
                      />
                    </label>
                    <label
                      data-component-id="input-field-text"
                      data-component-type="input-field"
                      data-component-variant="text"
                      className="flex flex-col gap-xs"
                    >
                      <span className="font-label text-label-lg text-on-surface" data-design-text-token="label-lg">
                        Email or WhatsApp <span className="text-apex-pink">*</span>
                      </span>
                      <input
                        type="text"
                        id="clientContact"
                        name="clientContact"
                        required
                        value={clientContact}
                        onChange={(e) => setClientContact(e.target.value)}
                        placeholder="e.g., thabo@company.co.za"
                        className="w-full px-md py-md rounded-md border border-outline-variant bg-surface-container-high text-on-surface placeholder-outline font-body text-body-md focus:outline-none focus:ring-2 focus:ring-apex-cyan focus:border-apex-cyan"
                      />
                    </label>
                  </div>
                </div>

                {/* Question 1 */}
                <label className="flex flex-col gap-xs">
                  <span className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">
                    1. Your Business &amp; Goal <span className="text-apex-pink">*</span>
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                    What does your business do, and what is the main goal for this website or store?
                  </span>
                  <textarea
                    id="q1BusinessGoal"
                    name="q1BusinessGoal"
                    rows={3}
                    required
                    value={q1BusinessGoal}
                    onChange={(e) => setQ1BusinessGoal(e.target.value)}
                    placeholder="Tell us about your business and what you want your site to achieve..."
                    className="w-full px-md py-md rounded-md border border-outline-variant bg-surface-container-lowest text-on-surface placeholder-outline font-body text-body-md focus:outline-none focus:ring-2 focus:ring-apex-cyan focus:border-apex-cyan"
                  />
                </label>

                {/* Question 2 */}
                <div className="flex flex-col gap-md">
                  <div className="flex flex-col gap-xs">
                    <span className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">
                      2. Which Option Fits Best? <span className="text-apex-pink">*</span>
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                      Select a package below and any optional add-ons:
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-md" id="packageRadioGroup">
                    {PACKAGE_OPTIONS.map((pkg) => (
                      <label
                        key={pkg.value}
                        className="flex items-center gap-md p-md rounded-md border border-outline-variant bg-surface-container-lowest hover:border-apex-cyan cursor-pointer has-[:checked]:border-apex-cyan has-[:checked]:bg-surface-container-high"
                      >
                        <input
                          type="radio"
                          name="selectedPackage"
                          value={pkg.value}
                          checked={selectedPackage === pkg.value}
                          onChange={() => setSelectedPackage(pkg.value)}
                          className="apex-radio text-apex-cyan focus:ring-apex-cyan shrink-0"
                        />
                        <div className="flex flex-col gap-xs">
                          <span className="font-label text-label-lg text-on-surface" data-design-text-token="label-lg">
                            {pkg.title}
                          </span>
                          <span className={`font-body text-body-sm ${pkg.subtitleClass}`} data-design-text-token="body-sm">
                            {pkg.subtitle}
                          </span>
                        </div>
                      </label>
                    ))}
                  </div>

                  {/* Optional Add-Ons Checkboxes */}
                  <div className="p-md rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col gap-sm">
                    <span className="font-label text-label-sm uppercase text-apex-pink" data-design-text-token="label-sm">
                      Optional Add-Ons (Quoted on Request)
                    </span>
                    <div className="flex flex-wrap gap-md">
                      {ADDON_ITEMS.map((addon) => (
                        <label
                          key={addon.id}
                          className="inline-flex items-center gap-sm font-body text-body-sm text-on-surface cursor-pointer bg-surface-container-high px-md py-sm rounded-sm border border-outline-variant hover:border-apex-magenta"
                        >
                          <input
                            type="checkbox"
                            name="addonsNeeded"
                            value={addon.id}
                            checked={selectedAddons.includes(addon.id)}
                            onChange={() => toggleItem(selectedAddons, setSelectedAddons, addon.id)}
                            className="apex-checkbox rounded-sm text-apex-magenta focus:ring-apex-magenta"
                          />
                          <span data-design-text-token="body-sm">{addon.checkboxLabel}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Question 3 */}
                <label className="flex flex-col gap-xs">
                  <span className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">
                    3. Pages &amp; Products
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                    Roughly how many pages do you need, or how many products will you be selling?
                  </span>
                  <input
                    type="text"
                    id="q3PagesProducts"
                    name="q3PagesProducts"
                    value={q3PagesProducts}
                    onChange={(e) => setQ3PagesProducts(e.target.value)}
                    placeholder="e.g., 5 pages, or ~30 apparel items with S/M/L sizes"
                    className="w-full px-md py-md rounded-md border border-outline-variant bg-surface-container-lowest text-on-surface placeholder-outline font-body text-body-md focus:outline-none focus:ring-2 focus:ring-apex-cyan focus:border-apex-cyan"
                  />
                </label>

                {/* Question 4 */}
                <div className="flex flex-col gap-md">
                  <div className="flex flex-col gap-xs">
                    <span className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">
                      4. Content &amp; Brand Assets
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                      Tick what you already have ready and what you need help with:
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                    <div className="p-md rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col gap-sm">
                      <span className="font-label text-label-sm uppercase text-apex-cyan" data-design-text-token="label-sm">
                        Assets You Already Have
                      </span>
                      {ASSETS_READY_OPTIONS.map((opt) => (
                        <label key={opt} className="flex items-center gap-sm font-body text-body-sm text-on-surface cursor-pointer">
                          <input
                            type="checkbox"
                            name="assetsReady"
                            value={opt}
                            checked={assetsReady.includes(opt)}
                            onChange={() => toggleItem(assetsReady, setAssetsReady, opt)}
                            className="apex-checkbox rounded-sm text-apex-cyan focus:ring-apex-cyan"
                          />
                          <span data-design-text-token="body-sm">{opt}</span>
                        </label>
                      ))}
                    </div>

                    <div className="p-md rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col gap-sm">
                      <span className="font-label text-label-sm uppercase text-apex-pink" data-design-text-token="label-sm">
                        Help Needed With
                      </span>
                      {HELP_NEEDED_OPTIONS.map((opt) => (
                        <label key={opt} className="flex items-center gap-sm font-body text-body-sm text-on-surface cursor-pointer">
                          <input
                            type="checkbox"
                            name="helpNeeded"
                            value={opt}
                            checked={helpNeeded.includes(opt)}
                            onChange={() => toggleItem(helpNeeded, setHelpNeeded, opt)}
                            className="apex-checkbox rounded-sm text-apex-magenta focus:ring-apex-magenta"
                          />
                          <span data-design-text-token="body-sm">{opt}</span>
                        </label>
                      ))}
                      <input
                        type="text"
                        id="q4AssetNotes"
                        name="q4AssetNotes"
                        value={q4AssetNotes}
                        onChange={(e) => setQ4AssetNotes(e.target.value)}
                        placeholder="Extra notes on content/assets..."
                        className="w-full px-md py-sm rounded-sm border border-outline-variant bg-surface-container-high text-on-surface placeholder-outline font-body text-body-sm focus:outline-none focus:ring-1 focus:ring-apex-cyan"
                      />
                    </div>
                  </div>
                </div>

                {/* Question 5 */}
                <div className="flex flex-col gap-md">
                  <div className="flex flex-col gap-xs">
                    <span className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">
                      5. Must-Have Features &amp; Integrations
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                      Tap the features you need or enter custom integrations below:
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-sm">
                    {FEATURE_OPTIONS.map((feat) => (
                      <label
                        key={feat}
                        className="inline-flex items-center gap-sm px-md py-sm rounded-md border border-outline-variant bg-surface-container-lowest font-body text-body-sm text-on-surface-variant cursor-pointer hover:border-apex-cyan has-[:checked]:bg-primary-container has-[:checked]:text-on-primary-container has-[:checked]:border-apex-cyan"
                      >
                        <input
                          type="checkbox"
                          name="features"
                          value={feat}
                          checked={selectedFeatures.includes(feat)}
                          onChange={() => toggleItem(selectedFeatures, setSelectedFeatures, feat)}
                          className="sr-only"
                        />
                        <span data-design-text-token="body-sm">{feat}</span>
                      </label>
                    ))}
                  </div>
                  <input
                    type="text"
                    id="q5OtherFeatures"
                    name="q5OtherFeatures"
                    value={q5OtherFeatures}
                    onChange={(e) => setQ5OtherFeatures(e.target.value)}
                    placeholder="Any other specific apps, integrations, or features?"
                    className="w-full px-md py-md rounded-md border border-outline-variant bg-surface-container-lowest text-on-surface placeholder-outline font-body text-body-md focus:outline-none focus:ring-2 focus:ring-apex-cyan focus:border-apex-cyan"
                  />
                </div>

                {/* Question 6 */}
                <label className="flex flex-col gap-xs">
                  <span className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">
                    6. Look &amp; Feel
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                    Share 1–3 websites or online stores you like the style of, or any look you want to avoid:
                  </span>
                  <textarea
                    id="q6LookFeel"
                    name="q6LookFeel"
                    rows={2}
                    value={q6LookFeel}
                    onChange={(e) => setQ6LookFeel(e.target.value)}
                    placeholder="Paste inspiration links or describe the vibe (e.g., clean & minimal, dark tech, luxury)..."
                    className="w-full px-md py-md rounded-md border border-outline-variant bg-surface-container-lowest text-on-surface placeholder-outline font-body text-body-md focus:outline-none focus:ring-2 focus:ring-apex-cyan focus:border-apex-cyan"
                  />
                </label>

                {/* Question 7 */}
                <label className="flex flex-col gap-xs">
                  <span className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">
                    7. Timeline &amp; Budget (ZAR)
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                    Target launch date and rough budget range in ZAR:
                  </span>
                  <input
                    type="text"
                    id="q7TimelineBudget"
                    name="q7TimelineBudget"
                    value={q7TimelineBudget}
                    onChange={(e) => setQ7TimelineBudget(e.target.value)}
                    placeholder="e.g., Hoping to launch within 3 weeks; budget around R7,500 – R10,000"
                    className="w-full px-md py-md rounded-md border border-outline-variant bg-surface-container-lowest text-on-surface placeholder-outline font-body text-body-md focus:outline-none focus:ring-2 focus:ring-apex-cyan focus:border-apex-cyan"
                  />
                </label>

                {/* Validation Message Box */}
                {formError && (
                  <div id="formErrorBox" className="p-md rounded-md bg-surface-container-high border border-error text-error font-body text-body-sm">
                    Please fill in your name, contact details, and your business &amp; goal so we can generate an accurate quote brief.
                  </div>
                )}

                {/* Submit Button */}
                <div className="flex flex-col gap-sm">
                  <button type="submit" className="btn-apex-gradient w-full py-md px-xl rounded-md text-surface-dim font-label text-label-lg cursor-pointer">
                    <span data-design-text-token="label-lg">Generate Project Brief →</span>
                  </button>
                  <p className="text-center font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                    No obligation. We review every brief personally and reply within 24 hours.
                  </p>
                </div>
              </form>
            ) : (
              /* Live Brief Generator Output */
              <div id="confirmationBox" className="mt-xl pt-xl border-t border-outline-variant flex flex-col gap-md">
                <div className="p-lg rounded-md bg-surface-container-lowest border border-apex-cyan flex items-start gap-md">
                  <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined" aria-hidden="true">check</span>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <h4 className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">
                      Your Apex Vision Studio Brief is Ready
                    </h4>
                    <p className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                      Copy your formatted brief below and send it via WhatsApp or email. We’ll get back to you within 24 hours.
                    </p>
                  </div>
                </div>

                <label htmlFor="briefOutput" className="font-label text-label-sm uppercase text-apex-pink" data-design-text-token="label-sm">
                  Formatted Project Brief
                </label>
                <textarea
                  id="briefOutput"
                  readOnly
                  rows={10}
                  value={briefOutput}
                  className="w-full p-md rounded-md bg-surface-container-lowest text-apex-cyan font-mono text-mono-sm border border-outline-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                />

                <div className="flex flex-wrap gap-md">
                  <button
                    type="button"
                    id="copyBriefBtn"
                    onClick={copyBrief}
                    className="btn-apex-gradient inline-flex items-center justify-center gap-sm px-lg py-md rounded-md text-surface-dim font-label text-label-lg cursor-pointer"
                  >
                    <span className="material-symbols-outlined" aria-hidden="true">content_copy</span>
                    <span id="copyBtnText" data-design-text-token="label-lg">
                      {copied ? 'Copied to Clipboard' : 'Copy Project Brief'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowConfirmation(false)}
                    className="inline-flex items-center justify-center px-lg py-md rounded-md bg-surface-container-high text-on-surface border border-outline-variant font-label text-label-lg hover:border-apex-cyan cursor-pointer"
                  >
                    <span data-design-text-token="label-lg">Edit Answers</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Studio Ethos / About Us Teaser Section */}
      <section id="about-teaser" className="py-2xl border-t border-outline-variant bg-surface">
        <div className="max-w-6xl mx-auto px-md sm:px-lg lg:px-xl">
          <div className="studio-card rounded-xl border border-outline-variant p-xl sm:p-2xl relative overflow-hidden">
            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-xl items-center">
              <div className="lg:col-span-8 flex flex-col gap-md">
                <span className="font-label text-label-sm uppercase text-apex-cyan" data-design-text-token="label-sm">
                  ABOUT US • NO CORPORATE FLUFF
                </span>
                <h2 className="font-headline text-headline-md text-on-surface text-balance" data-design-text-token="headline-md">
                  Direct to the builders. Built for South African businesses.
                </h2>
                <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty" data-design-text-token="body-md">
                  Apex Vision Studio is a hands-on web and Shopify studio. No 6-month retainers, no buzzword manifestos—just clean, fast sites wired up with PayFast, Yoco, Paystack, and WhatsApp lead capture.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-end gap-sm">
                <a href="#intake" className="btn-apex-gradient inline-flex items-center justify-center gap-sm px-xl py-md rounded-md text-surface-dim font-label text-label-lg">
                  <span data-design-text-token="label-lg">Start Your Brief</span>
                  <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
