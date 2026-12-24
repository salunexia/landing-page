import { useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { WHATSAPP_CONTACT_HREF } from '../data/salunexiaContent';

const NAV_LINKS = [
  { label: 'Chatbot', href: '#chatbot' },
  { label: 'Why WhatsApp', href: '#why-whatsapp' },
  { label: 'Our Story', href: '#our-story' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  onNavigate?: (path: string, hash?: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('/', hash);
    }
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-canvas/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[72px] max-w-container items-center justify-between px-5 sm:px-8">
        <a
          href="/#top"
          onClick={(e) => handleNavClick(e, '#top')}
          className="ui-dim ui-focus flex items-center gap-3 rounded-control py-1"
          aria-label="Salunexia home"
        >
          <img
            src="/logo.jpeg"
            alt="Salunexia logo"
            width={36}
            height={36}
            className="h-9 w-9 rounded-lg object-contain"
          />
          <span className="text-[19px] font-bold tracking-[-0.02em] text-ink">
            Salunexia
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={`/${link.href}`}
              onClick={(e) => handleNavClick(e, link.href)}
              className="ui-link ui-focus py-1 text-[15px] font-medium text-ink-secondary hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href={`/${WHATSAPP_CONTACT_HREF}`}
            onClick={(e) => handleNavClick(e, WHATSAPP_CONTACT_HREF)}
            className="ui-press ui-press--on-dark ui-focus inline-flex h-10 items-center gap-1.5 rounded-control bg-brand px-4 text-[14px] font-semibold text-white hover:bg-brand-hover"
          >
            <span>Contact Us</span>
            <ArrowRight className="ui-icon-nudge h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="ui-press ui-focus inline-flex h-10 w-10 items-center justify-center rounded-control border border-border text-ink md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-border bg-canvas px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={`/${link.href}`}
                onClick={(e) => handleNavClick(e, link.href)}
                className="ui-dim ui-focus rounded-control px-3 py-2.5 text-[15px] font-medium text-ink-secondary hover:bg-surface hover:text-ink"
              >
                {link.label}
              </a>
            ))}
            <a
              href={`/${WHATSAPP_CONTACT_HREF}`}
              onClick={(e) => handleNavClick(e, WHATSAPP_CONTACT_HREF)}
              className="ui-press ui-press--on-dark ui-focus mt-3 inline-flex h-11 items-center justify-center gap-1.5 rounded-control bg-brand px-4 text-[15px] font-semibold text-white hover:bg-brand-hover"
            >
              <span>Contact Us</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
