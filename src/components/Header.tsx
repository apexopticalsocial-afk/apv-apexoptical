import { useState } from 'react';

export type PageId = 'services' | 'portfolio';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId, hash?: string) => void;
}

export function Header({ activePage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (page: PageId, hash?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, hash);
  };

  return (
    <header className="sticky top-0 z-50 bg-surface/90 backdrop-blur-xl border-b border-outline-variant">
      <div className="max-w-6xl mx-auto px-md sm:px-lg lg:px-xl py-md flex items-center justify-between gap-md">
        {/* Brand Logo & Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleNav('services', 'top');
          }}
          className="flex items-center gap-sm sm:gap-md group min-w-0"
        >
          <div className="w-10 h-10 shrink-0 rounded-md bg-surface-container-high border border-outline-variant flex items-center justify-center group-hover:border-apex-cyan transition-colors duration-state-change">
            <svg className="w-7 h-7" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <defs>
                <linearGradient id="navApexGrad" x1="10" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#06F0D8" />
                  <stop offset="50%" stopColor="#2563EB" />
                  <stop offset="100%" stopColor="#EC4899" />
                </linearGradient>
              </defs>
              <path d="M32 10L51 50H42L32 28L22 50H13L32 10Z" fill="url(#navApexGrad)" />
              <ellipse cx="32" cy="38" rx="12" ry="7.5" fill="#0D1321" stroke="url(#navApexGrad)" strokeWidth="2.5" />
              <circle cx="32" cy="38" r="4" fill="#06F0D8" />
            </svg>
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-display text-title-lg text-on-surface leading-none whitespace-nowrap" data-design-text-token="title-lg">
              Apex Vision <span className="text-apex-cyan">Studio</span>
            </span>
            <span className="font-label text-label-sm uppercase text-on-surface-variant hidden sm:block mt-xs" data-design-text-token="label-sm">
              Web • Brand • Shopify
            </span>
          </div>
        </a>

        {/* Navigation Links + Right CTA */}
        <div className="flex items-center gap-md sm:gap-lg shrink-0">
          <nav className="hidden md:flex items-center gap-lg font-label text-label-lg text-on-surface-variant" aria-label="Primary navigation">
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                handleNav('services', 'services');
              }}
              className={
                activePage === 'services'
                  ? 'text-apex-cyan hover:text-primary transition-colors duration-state-change'
                  : 'hover:text-apex-cyan transition-colors duration-state-change'
              }
            >
              Web Services
            </a>
            <a
              href="#addons"
              onClick={(e) => {
                e.preventDefault();
                handleNav('services', 'addons');
              }}
              className="hover:text-apex-cyan transition-colors duration-state-change"
            >
              Add-Ons
            </a>
            <a
              href="#portfolio"
              onClick={(e) => {
                e.preventDefault();
                handleNav('portfolio', 'top');
              }}
              className={
                activePage === 'portfolio'
                  ? 'text-apex-cyan hover:text-primary transition-colors duration-state-change'
                  : 'hover:text-apex-cyan transition-colors duration-state-change'
              }
            >
              Portfolio
            </a>
            <a
              href="#intake"
              onClick={(e) => {
                e.preventDefault();
                handleNav('services', 'intake');
              }}
              className="hover:text-apex-cyan transition-colors duration-state-change"
            >
              Quote Form
            </a>
            {activePage === 'services' && (
              <a
                href="#about-teaser"
                onClick={(e) => {
                  e.preventDefault();
                  handleNav('services', 'about-teaser');
                }}
                className="hover:text-apex-cyan transition-colors duration-state-change"
              >
                Studio
              </a>
            )}
          </nav>

          <a
            href="#intake"
            onClick={(e) => {
              e.preventDefault();
              handleNav('services', 'intake');
            }}
            data-component-id="button-secondary"
            data-component-type="button"
            data-component-variant="secondary"
            className="inline-flex items-center justify-center px-md sm:px-lg py-sm rounded-md bg-surface-container-high text-on-surface border border-outline-variant font-label text-label-lg hover:border-apex-cyan hover:text-apex-cyan transition-colors duration-state-change shrink-0 whitespace-nowrap"
          >
            <span data-design-text-token="label-lg">Get a Quote</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md bg-surface-container-high border border-outline-variant text-on-surface hover:border-apex-cyan hover:text-apex-cyan transition-colors duration-state-change cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          className="md:hidden border-t border-outline-variant bg-surface-dim px-md py-md flex flex-col gap-sm font-label text-label-lg text-on-surface-variant"
          aria-label="Mobile navigation"
        >
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              handleNav('services', 'services');
            }}
            className={`py-sm px-sm rounded-sm ${activePage === 'services' ? 'text-apex-cyan bg-surface-container-low' : 'hover:text-apex-cyan'}`}
          >
            Web Services
          </a>
          <a
            href="#addons"
            onClick={(e) => {
              e.preventDefault();
              handleNav('services', 'addons');
            }}
            className="py-sm px-sm rounded-sm hover:text-apex-cyan"
          >
            Add-Ons
          </a>
          <a
            href="#portfolio"
            onClick={(e) => {
              e.preventDefault();
              handleNav('portfolio', 'top');
            }}
            className={`py-sm px-sm rounded-sm ${activePage === 'portfolio' ? 'text-apex-cyan bg-surface-container-low' : 'hover:text-apex-cyan'}`}
          >
            Portfolio
          </a>
          <a
            href="#intake"
            onClick={(e) => {
              e.preventDefault();
              handleNav('services', 'intake');
            }}
            className="py-sm px-sm rounded-sm hover:text-apex-cyan"
          >
            Quote Form
          </a>
          <a
            href="#about-teaser"
            onClick={(e) => {
              e.preventDefault();
              handleNav('services', 'about-teaser');
            }}
            className="py-sm px-sm rounded-sm hover:text-apex-cyan"
          >
            Studio
          </a>
        </nav>
      )}
    </header>
  );
}
