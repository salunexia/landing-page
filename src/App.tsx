import { useCallback, useEffect, useState } from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { WhatsAppPreview } from './components/WhatsAppPreview';
import { ChatbotWorkbench } from './components/ChatbotWorkbench';
import { WhyWhatsApp } from './components/WhyWhatsApp';
import { StoryVisionMission } from './components/StoryVisionMission';
import { ContactFooter } from './components/ContactFooter';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { TermsOfService } from './pages/TermsOfService';
import { CHATBOT_SECTION, HERO_CONTENT, WHATSAPP_CONTACT_HREF } from './data/salunexiaContent';

function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

export function App() {
  const [currentPath, setCurrentPath] = useState(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (currentPath === '/privacy-policy') {
      document.title = 'Privacy Policy — Salunexia';
    } else if (currentPath === '/terms-of-service' || currentPath === '/terms') {
      document.title = 'Terms of Service — Salunexia';
    } else {
      document.title = 'Salunexia — Advancing Healthcare Through Technology';
    }
  }, [currentPath]);

  const navigate = useCallback((path: string, hash?: string) => {
    const normalized = normalizePath(path);
    const targetUrl = hash ? `${normalized}${hash}` : normalized;
    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
    setCurrentPath(normalized);

    if (hash) {
      window.setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const isPrivacy = currentPath === '/privacy-policy';
  const isTerms = currentPath === '/terms-of-service' || currentPath === '/terms';

  return (
    <div id="top" className="min-h-screen bg-canvas text-ink">
      <a
        href="#main-content"
        className="ui-focus sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-control focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Navbar onNavigate={navigate} />

      <main id="main-content">
        {isPrivacy ? (
          <PrivacyPolicy onNavigate={navigate} />
        ) : isTerms ? (
          <TermsOfService onNavigate={navigate} />
        ) : (
          <>
            {/* Hero — Asymmetric stage posture: headline, lead, action, and live product preview above the fold */}
            <section className="bg-canvas pb-20 pt-12 sm:pb-28 sm:pt-16 lg:pt-20">
              <div className="mx-auto max-w-container px-5 sm:px-8">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
                  <div className="lg:col-span-6">
                    <h1 className="text-[clamp(2.35rem,4.5vw,3.6rem)] font-bold leading-[1.08] tracking-[-0.025em] text-ink">
                      {HERO_CONTENT.headline}
                    </h1>
                    <p className="mt-5 max-w-xl text-[18px] leading-[1.6] text-ink-secondary">
                      {HERO_CONTENT.lead}
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <a
                        href={WHATSAPP_CONTACT_HREF}
                        className="ui-press ui-press--on-dark ui-focus inline-flex h-12 items-center gap-2 rounded-control bg-brand px-6 text-[15px] font-semibold text-white hover:bg-brand-hover"
                      >
                        <span>{HERO_CONTENT.primaryCta}</span>
                        <ArrowRight className="ui-icon-nudge h-4 w-4" aria-hidden="true" />
                      </a>
                      <a
                        href="#chatbot"
                        className="ui-press ui-focus inline-flex h-12 items-center gap-2 rounded-control border border-border-strong bg-canvas px-5 text-[15px] font-semibold text-ink hover:bg-surface"
                      >
                        <span>{HERO_CONTENT.secondaryCta}</span>
                        <ArrowDownRight className="h-4 w-4 text-brand" aria-hidden="true" />
                      </a>
                    </div>

                    {/* Our Focus integrated directly beneath CTA as crisp clinical anchor */}
                    <div className="mt-10 border-t border-border pt-6">
                      <p className="text-[13px] font-semibold text-brand">
                        {HERO_CONTENT.focusLabel}
                      </p>
                      <p className="mt-1.5 max-w-lg text-[15px] leading-[1.6] text-ink-secondary">
                        {HERO_CONTENT.focusText}
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <WhatsAppPreview feature={CHATBOT_SECTION.features[0]} compact />
                  </div>
                </div>
              </div>
            </section>

            <ChatbotWorkbench />
            <WhyWhatsApp />
            <StoryVisionMission />
          </>
        )}
      </main>

      <ContactFooter onNavigate={navigate} />
    </div>
  );
}

export default App;
