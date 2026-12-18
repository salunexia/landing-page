import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { WhatsAppPreview } from './components/WhatsAppPreview';
import { ChatbotWorkbench } from './components/ChatbotWorkbench';
import { WhyWhatsApp } from './components/WhyWhatsApp';
import { StoryVisionMission } from './components/StoryVisionMission';
import { ContactFooter } from './components/ContactFooter';
import { CHATBOT_SECTION, HERO_CONTENT, WHATSAPP_CONTACT_HREF } from './data/salunexiaContent';

export function App() {
  return (
    <div id="top" className="min-h-screen bg-canvas text-ink">
      <a
        href="#main-content"
        className="ui-focus sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-control focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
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
      </main>

      <ContactFooter />
    </div>
  );
}

export default App;
