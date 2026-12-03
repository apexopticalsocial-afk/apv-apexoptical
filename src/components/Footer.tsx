import type { PageId } from './Header';

interface FooterProps {
  activePage: PageId;
  onNavigate: (page: PageId, hash?: string) => void;
}

export function Footer({ activePage, onNavigate }: FooterProps) {
  return (
    <footer className="bg-surface-dim border-t border-outline-variant py-xl">
      <div className="max-w-6xl mx-auto px-md sm:px-lg lg:px-xl flex flex-col sm:flex-row items-center justify-between gap-md font-body text-body-sm text-on-surface-variant">
        <span data-design-text-token="body-sm">© 2026 Apex Vision Studio. Web Design &amp; Shopify Launch.</span>
        <div className="flex items-center gap-lg">
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('services', 'services');
            }}
            className="hover:text-apex-cyan transition-colors duration-state-change"
          >
            Services
          </a>
          <a
            href="#addons"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('services', 'addons');
            }}
            className="hover:text-apex-cyan transition-colors duration-state-change"
          >
            Add-Ons
          </a>
          <a
            href="#portfolio"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('portfolio', 'top');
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
              onNavigate('services', 'intake');
            }}
            className="hover:text-apex-cyan transition-colors duration-state-change"
          >
            Quote Form
          </a>
        </div>
      </div>
    </footer>
  );
}
