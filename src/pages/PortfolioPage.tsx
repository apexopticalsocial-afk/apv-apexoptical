import { useState } from 'react';
import { SmartArtwork } from '../components/EmblemArtwork';
import type { PageId } from '../components/Header';

type PortfolioFilter = 'all' | 'web-design' | 'branding' | 'ui-ux';

interface PortfolioPageProps {
  onNavigate: (page: PageId, hash?: string) => void;
}

const KAROO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrDb9xlf60B7klnDVv3557cJNOlPvyRxipHzdSgW4p8Us0GObHexOHIj9fuKURQ3jR86waLJ8ZxxiLi9gGJOhUBs2yThx9zIhfCfYi-fffJi76rTWVmHrYG-ePbZ-8THfpmV0oGunt1Uh7vjIPBg8MxlOAu7pAk_qL4Q989wH-y7rI82VfXGKZJXqCij7x4AN5IgVna_y6-eCGtW32Jpyi9WUR3Z1GmSSq14Uq2TUOw31LhSqHpowXXt45gxcB8lWA';

const PULSE_GRID_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCKnCLwXmKGEmuJUlY7LHMxiDHCQTv8lRZin8u3zGhtwSNuFhQEzAsQUCPknHOM-d_NmMIP_ilc85qRhCXEnid71lZmIxBZwvl2en7zWQEBbRIFBi54sZYt5wcNUYDjDCq9IuO3jEFbxK9hGnzUmC3-0xNofcVqLXTInK9vujcVEqCk3QhbjEVnCvTd7ZGHnxy30KkqGAY4QtgvvF3F-_jT9O0_TJepYvWweXnHbDcm14d3ZFiLbuCj0Fn4Pg';

const KINETIX_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCF0s58Tjqis96MDFQTVL69fDpi7rw9TfFDtGeM3d8oTcIwnT77rfgLIVHFqOhGLR0WSe3dxXE_aPliwroc6Ep2J0OqRyu6R4W74wXNgkdIAsj63kyd9nArGJ6SDVVa_q26suWHr5AQcEo4TPBBLS8IPN5rayN4uc-4-hiHdwFzpBAyl1qhVGeiG5dVmcq4jIEBQYX1LceclCydLXVyuB4xYKkKIvXzHmmogrWjLjWxWRd2i2YpsMA28hW7';

const FILTER_TABS: Array<{ id: PortfolioFilter; label: string; hoverClass: string }> = [
  { id: 'all', label: 'All Work', hoverClass: 'hover:border-apex-cyan hover:text-apex-cyan' },
  { id: 'web-design', label: 'Web Design', hoverClass: 'hover:border-apex-cyan hover:text-apex-cyan' },
  { id: 'branding', label: 'Branding', hoverClass: 'hover:border-apex-magenta hover:text-apex-pink' },
  { id: 'ui-ux', label: 'UI/UX', hoverClass: 'hover:border-apex-cyan hover:text-apex-cyan' },
];

export function PortfolioPage({ onNavigate }: PortfolioPageProps) {
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>('all');

  const showCategory = (category: Exclude<PortfolioFilter, 'all'>) =>
    activeFilter === 'all' || activeFilter === category;

  const goToIntake = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate('services', 'intake');
  };

  return (
    <main id="top" className="flex-1">
      {/* Portfolio Hero & Category Filter Bar */}
      <section className="relative overflow-hidden circuit-grid pt-2xl pb-2xl border-b border-outline-variant">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-8 right-16 w-80 h-80 rounded-full bg-apex-cobalt opacity-20 blur-3xl" />
          <div className="absolute bottom-0 left-16 w-72 h-72 rounded-full bg-apex-magenta opacity-15 blur-3xl" />
        </div>

        <div className="relative max-w-6xl mx-auto px-md sm:px-lg lg:px-xl flex flex-col gap-lg">
          <div className="flex flex-col gap-md max-w-3xl">
            <span
              data-component-id="typography-label"
              data-component-type="typography"
              data-component-variant="label"
              data-design-text-token="label-sm"
              className="font-label text-label-sm uppercase text-apex-cyan"
            >
              SELECTED WORK &amp; CASE STUDIES
            </span>

            <h1
              data-component-id="typography-display"
              data-component-type="typography"
              data-component-variant="display"
              data-design-text-token="display-lg"
              className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance"
            >
              Digital Craft Built <span className="text-apex-cyan">to Perform.</span>
            </h1>

            <p
              data-component-id="typography-body"
              data-component-type="typography"
              data-component-variant="body"
              data-design-text-token="body-lg"
              className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty"
            >
              Explore recent launches across conversion-focused web design, high-tech brand systems, and precision product UI/UX.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-sm pt-sm" role="tablist" aria-label="Filter portfolio by category">
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  data-filter={tab.id}
                  onClick={() => setActiveFilter(tab.id)}
                  className={
                    isSelected
                      ? 'filter-tab px-lg py-sm rounded-full bg-primary-container text-on-primary-container font-label text-label-lg cursor-pointer transition-colors duration-state-change'
                      : `filter-tab px-lg py-sm rounded-full bg-surface-container-high text-on-surface-variant border border-outline-variant ${tab.hoverClass} font-label text-label-lg cursor-pointer transition-colors duration-state-change`
                  }
                >
                  <span data-design-text-token="label-lg">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Categories Container */}
      <div className="max-w-6xl mx-auto px-md sm:px-lg lg:px-xl py-3xl flex flex-col gap-3xl">
        {/* CATEGORY 1: WEB DESIGN */}
        {showCategory('web-design') && (
          <section id="web-design" data-category="web-design" className="portfolio-section flex flex-col gap-xl">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-md pb-md border-b border-outline-variant">
              <div className="flex flex-col gap-xs">
                <span className="font-label text-label-sm uppercase text-apex-cyan" data-design-text-token="label-sm">
                  01 • CATEGORY
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface" data-design-text-token="headline-lg">
                  Web Design
                </h2>
              </div>
              <p className="font-body text-body-md text-on-surface-variant max-w-md" data-design-text-token="body-md">
                Custom storefronts and marketing sites engineered for fast load times and local South African checkout flows.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl items-stretch">
              {/* Web Design Project 1 */}
              <article
                data-component-id="card-action"
                data-component-type="card"
                data-component-variant="action"
                className="studio-card rounded-lg border border-outline-variant overflow-hidden flex flex-col justify-between hover:border-apex-cyan transition-colors duration-state-change h-full"
              >
                <div>
                  <div className="relative aspect-video bg-surface-container-lowest overflow-hidden border-b border-outline-variant">
                    <SmartArtwork
                      src={KAROO_IMAGE_URL}
                      alt="Karoo Botanicals Shopify Storefront interface preview"
                      variant="karoo-botanicals"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-xl flex flex-col gap-md">
                    <div className="flex items-center justify-between gap-sm flex-wrap">
                      <span className="px-md py-xs rounded-full bg-surface-container-lowest border border-apex-cyan text-apex-cyan font-label text-label-sm" data-design-text-token="label-sm">
                        Shopify • Web Design
                      </span>
                      <span className="font-mono text-mono-sm text-apex-pink tabular-nums">+42% Checkout Conversion</span>
                    </div>
                    <h3 className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">
                      Karoo Botanicals Storefront
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant" data-design-text-token="body-md">
                      Full Shopify launch with 48 botanical SKUs, PayFast &amp; Yoco integration, and automated local courier zones.
                    </p>
                  </div>
                </div>
                <footer className="px-xl pb-xl">
                  <a
                    href="#intake"
                    onClick={goToIntake}
                    className="inline-flex items-center justify-center gap-sm w-full py-md px-lg rounded-md bg-surface-container-lowest text-on-surface border border-apex-cyan font-label text-label-lg hover:bg-primary-container hover:text-on-primary-container transition-colors duration-state-change"
                  >
                    <span data-design-text-token="label-lg">Request Similar Build</span>
                    <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
                  </a>
                </footer>
              </article>

              {/* Web Design Project 2 */}
              <article
                data-component-id="card-action"
                data-component-type="card"
                data-component-variant="action"
                className="studio-card rounded-lg border border-outline-variant overflow-hidden flex flex-col justify-between hover:border-apex-cyan transition-colors duration-state-change h-full"
              >
                <div>
                  <div className="relative aspect-video bg-surface-container-lowest overflow-hidden border-b border-outline-variant p-lg flex items-center justify-center circuit-grid">
                    {/* Geometric High-Tech Browser Wireframe Preview */}
                    <div className="w-full h-full rounded-md bg-surface-container border border-outline-variant p-md flex flex-col justify-between shadow-xl">
                      <div className="flex items-center justify-between border-b border-outline-variant pb-sm">
                        <div className="flex items-center gap-xs">
                          <span className="w-2.5 h-2.5 rounded-full bg-apex-magenta" />
                          <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                          <span className="w-2.5 h-2.5 rounded-full bg-apex-cyan" />
                        </div>
                        <span className="font-mono text-mono-sm text-apex-cyan">vanguard-arch.co.za</span>
                      </div>
                      <div className="grid grid-cols-12 gap-md items-center my-auto">
                        <div className="col-span-7 flex flex-col gap-xs">
                          <div className="h-2.5 w-3/4 rounded-full bg-on-surface" />
                          <div className="h-2 w-full rounded-full bg-outline" />
                          <div className="h-2 w-2/3 rounded-full bg-outline" />
                          <div className="mt-xs h-5 w-24 rounded-sm bg-gradient-to-r from-apex-cyan to-apex-cobalt" />
                        </div>
                        <div className="col-span-5 h-20 rounded-sm border border-apex-cyan bg-surface-container-lowest flex items-center justify-center">
                          <span className="material-symbols-outlined text-apex-cyan">architecture</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-xl flex flex-col gap-md">
                    <div className="flex items-center justify-between gap-sm flex-wrap">
                      <span className="px-md py-xs rounded-full bg-surface-container-lowest border border-apex-cyan text-apex-cyan font-label text-label-sm" data-design-text-token="label-sm">
                        Starter Site • Web Design
                      </span>
                      <span className="font-mono text-mono-sm text-apex-cyan tabular-nums">0.6s First Paint</span>
                    </div>
                    <h3 className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">
                      Vanguard Architecture Studio
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant" data-design-text-token="body-md">
                      5-page responsive portfolio with interactive project galleries, WhatsApp consultation routing, and technical SEO.
                    </p>
                  </div>
                </div>
                <footer className="px-xl pb-xl">
                  <a
                    href="#intake"
                    onClick={goToIntake}
                    className="inline-flex items-center justify-center gap-sm w-full py-md px-lg rounded-md bg-surface-container-lowest text-on-surface border border-apex-cyan font-label text-label-lg hover:bg-primary-container hover:text-on-primary-container transition-colors duration-state-change"
                  >
                    <span data-design-text-token="label-lg">Request Similar Build</span>
                    <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
                  </a>
                </footer>
              </article>
            </div>
          </section>
        )}

        {/* CATEGORY 2: BRANDING */}
        {showCategory('branding') && (
          <section id="branding" data-category="branding" className="portfolio-section flex flex-col gap-xl">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-md pb-md border-b border-outline-variant">
              <div className="flex flex-col gap-xs">
                <span className="font-label text-label-sm uppercase text-apex-pink" data-design-text-token="label-sm">
                  02 • CATEGORY
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface" data-design-text-token="headline-lg">
                  Branding
                </h2>
              </div>
              <p className="font-body text-body-md text-on-surface-variant max-w-md" data-design-text-token="body-md">
                Distinctive geometric emblems, color architecture, and typography systems built for digital-first brands.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl items-stretch">
              {/* Branding Project 1 */}
              <article
                data-component-id="card-action"
                data-component-type="card"
                data-component-variant="action"
                className="studio-card rounded-lg border border-outline-variant overflow-hidden flex flex-col justify-between hover:border-apex-magenta transition-colors duration-state-change h-full"
              >
                <div>
                  <div className="relative aspect-video bg-surface-container-lowest overflow-hidden border-b border-outline-variant">
                    <SmartArtwork
                      src={PULSE_GRID_IMAGE_URL}
                      alt="Pulse Grid Energy visual identity and stationery system"
                      variant="pulse-grid"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-xl flex flex-col gap-md">
                    <div className="flex items-center justify-between gap-sm flex-wrap">
                      <span className="px-md py-xs rounded-full bg-surface-container-lowest border border-apex-magenta text-apex-pink font-label text-label-sm" data-design-text-token="label-sm">
                        Identity • Brand System
                      </span>
                      <span className="font-mono text-mono-sm text-apex-pink">Logo + Guidelines</span>
                    </div>
                    <h3 className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">
                      Pulse Grid Energy Identity
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant" data-design-text-token="body-md">
                      Modular geometric mark, neon-accented dark palette, and digital collateral for a Cape Town solar tech startup.
                    </p>
                  </div>
                </div>
                <footer className="px-xl pb-xl">
                  <a
                    href="#intake"
                    onClick={goToIntake}
                    className="inline-flex items-center justify-center gap-sm w-full py-md px-lg rounded-md bg-surface-container-lowest text-on-surface border border-apex-magenta font-label text-label-lg hover:bg-secondary-container hover:text-on-secondary-container transition-colors duration-state-change"
                  >
                    <span data-design-text-token="label-lg">Build Your Brand</span>
                    <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
                  </a>
                </footer>
              </article>

              {/* Branding Project 2 */}
              <article
                data-component-id="card-action"
                data-component-type="card"
                data-component-variant="action"
                className="studio-card rounded-lg border border-outline-variant overflow-hidden flex flex-col justify-between hover:border-apex-magenta transition-colors duration-state-change h-full"
              >
                <div>
                  <div className="relative aspect-video bg-surface-container-lowest overflow-hidden border-b border-outline-variant p-lg flex items-center justify-center circuit-grid">
                    <SmartArtwork
                      src={KINETIX_IMAGE_URL}
                      alt="Kinetix Audio geometric prism emblem and color system"
                      variant="apex-emblem"
                      className="w-36 h-36 object-cover rounded-lg border border-apex-magenta shadow-2xl"
                    />
                  </div>
                  <div className="p-xl flex flex-col gap-md">
                    <div className="flex items-center justify-between gap-sm flex-wrap">
                      <span className="px-md py-xs rounded-full bg-surface-container-lowest border border-apex-magenta text-apex-pink font-label text-label-sm" data-design-text-token="label-sm">
                        Rebrand • Packaging
                      </span>
                      <span className="font-mono text-mono-sm text-apex-cyan">3D Emblem + Type</span>
                    </div>
                    <h3 className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">
                      Kinetix Audio Brand System
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant" data-design-text-token="body-md">
                      High-contrast visual language, custom typography pairing, and social launch kit for a boutique audio hardware label.
                    </p>
                  </div>
                </div>
                <footer className="px-xl pb-xl">
                  <a
                    href="#intake"
                    onClick={goToIntake}
                    className="inline-flex items-center justify-center gap-sm w-full py-md px-lg rounded-md bg-surface-container-lowest text-on-surface border border-apex-magenta font-label text-label-lg hover:bg-secondary-container hover:text-on-secondary-container transition-colors duration-state-change"
                  >
                    <span data-design-text-token="label-lg">Build Your Brand</span>
                    <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
                  </a>
                </footer>
              </article>
            </div>
          </section>
        )}

        {/* CATEGORY 3: UI/UX */}
        {showCategory('ui-ux') && (
          <section id="ui-ux" data-category="ui-ux" className="portfolio-section flex flex-col gap-xl">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-md pb-md border-b border-outline-variant">
              <div className="flex flex-col gap-xs">
                <span className="font-label text-label-sm uppercase text-apex-cyan" data-design-text-token="label-sm">
                  03 • CATEGORY
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface" data-design-text-token="headline-lg">
                  UI/UX
                </h2>
              </div>
              <p className="font-body text-body-md text-on-surface-variant max-w-md" data-design-text-token="body-md">
                Structured interfaces, interactive prototypes, and frictionless user journeys built on reusable design tokens.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl items-stretch">
              {/* UI/UX Project 1 */}
              <article
                data-component-id="card-action"
                data-component-type="card"
                data-component-variant="action"
                className="studio-card rounded-lg border border-outline-variant overflow-hidden flex flex-col justify-between hover:border-apex-cyan transition-colors duration-state-change h-full"
              >
                <div>
                  <div className="relative aspect-video bg-surface-container-lowest overflow-hidden border-b border-outline-variant">
                    <img
                      src="/assets/images/nexus-telemetry.png"
                      alt="Nexus Telemetry SaaS analytics UI/UX dashboard"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-xl flex flex-col gap-md">
                    <div className="flex items-center justify-between gap-sm flex-wrap">
                      <span className="px-md py-xs rounded-full bg-surface-container-lowest border border-apex-cyan text-apex-cyan font-label text-label-sm" data-design-text-token="label-sm">
                        SaaS • Design System
                      </span>
                      <span className="font-mono text-mono-sm text-apex-cyan tabular-nums">38% Faster Task Flow</span>
                    </div>
                    <h3 className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">
                      Nexus Telemetry Portal
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant" data-design-text-token="body-md">
                      Dark-mode analytics interface with real-time fleet metrics, filterable data tables, and a tokenized component kit.
                    </p>
                  </div>
                </div>
                <footer className="px-xl pb-xl">
                  <a
                    href="#intake"
                    onClick={goToIntake}
                    className="inline-flex items-center justify-center gap-sm w-full py-md px-lg rounded-md bg-surface-container-lowest text-on-surface border border-apex-cyan font-label text-label-lg hover:bg-primary-container hover:text-on-primary-container transition-colors duration-state-change"
                  >
                    <span data-design-text-token="label-lg">Discuss UI/UX Scope</span>
                    <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
                  </a>
                </footer>
              </article>

              {/* UI/UX Project 2 */}
              <article
                data-component-id="card-action"
                data-component-type="card"
                data-component-variant="action"
                className="studio-card rounded-lg border border-outline-variant overflow-hidden flex flex-col justify-between hover:border-apex-cyan transition-colors duration-state-change h-full"
              >
                <div>
                  <div className="relative aspect-video bg-surface-container-lowest overflow-hidden border-b border-outline-variant p-lg flex items-center justify-center circuit-grid">
                    {/* Geometric Checkout Flow Wireframe Preview */}
                    <div className="w-full h-full rounded-md bg-surface-container border border-outline-variant p-md flex flex-col justify-between shadow-xl">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-mono-sm text-apex-pink">CHECKOUT UX // 2-STEP</span>
                        <span className="px-sm py-xs rounded-full bg-surface-container-lowest border border-apex-cyan font-mono text-mono-sm text-apex-cyan">
                          ZAR READY
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-sm my-auto">
                        <div className="col-span-2 flex flex-col gap-xs">
                          <div className="h-6 rounded-sm bg-surface-container-lowest border border-outline-variant" />
                          <div className="h-6 rounded-sm bg-surface-container-lowest border border-apex-cyan" />
                        </div>
                        <div className="col-span-1 rounded-sm bg-surface-container-high border border-outline-variant p-xs flex flex-col justify-between">
                          <div className="h-2 w-full rounded-full bg-apex-pink" />
                          <div className="h-4 w-full rounded-sm bg-primary-container" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-xl flex flex-col gap-md">
                    <div className="flex items-center justify-between gap-sm flex-wrap">
                      <span className="px-md py-xs rounded-full bg-surface-container-lowest border border-apex-cyan text-apex-cyan font-label text-label-sm" data-design-text-token="label-sm">
                        Mobile UX • Prototype
                      </span>
                      <span className="font-mono text-mono-sm text-apex-pink tabular-nums">2-Tap Mobile Pay</span>
                    </div>
                    <h3 className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">
                      PayFlow SA Merchant Checkout
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant" data-design-text-token="body-md">
                      Streamlined mobile checkout flow reducing form drop-off with instant EFT, card, and wallet selection states.
                    </p>
                  </div>
                </div>
                <footer className="px-xl pb-xl">
                  <a
                    href="#intake"
                    onClick={goToIntake}
                    className="inline-flex items-center justify-center gap-sm w-full py-md px-lg rounded-md bg-surface-container-lowest text-on-surface border border-apex-cyan font-label text-label-lg hover:bg-primary-container hover:text-on-primary-container transition-colors duration-state-change"
                  >
                    <span data-design-text-token="label-lg">Discuss UI/UX Scope</span>
                    <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
                  </a>
                </footer>
              </article>
            </div>
          </section>
        )}

        {/* Bottom Conversion CTA Banner */}
        <section className="studio-card rounded-xl border border-outline-variant p-xl sm:p-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-center">
            <div className="lg:col-span-8 flex flex-col gap-sm">
              <span className="font-label text-label-sm uppercase text-apex-pink" data-design-text-token="label-sm">
                READY TO LAUNCH?
              </span>
              <h2 className="font-headline text-headline-md text-on-surface text-balance" data-design-text-token="headline-md">
                Want results like these for your own brand?
              </h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty" data-design-text-token="body-md">
                Pick a starter package or send your custom requirements through our 7-step brief—we reply within 24 hours.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-end gap-sm">
              <a
                href="#intake"
                onClick={goToIntake}
                data-component-id="button-primary"
                data-component-type="button"
                data-component-variant="primary"
                className="btn-apex-gradient inline-flex items-center justify-center gap-sm px-xl py-md rounded-md text-surface-dim font-label text-label-lg"
              >
                <span data-design-text-token="label-lg">Start Your Project</span>
                <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
