import { useState } from 'react';
import { CHATBOT_SECTION } from '../data/salunexiaContent';
import { WhatsAppPreview } from './WhatsAppPreview';

export function ChatbotWorkbench() {
  const [activeId, setActiveId] = useState(CHATBOT_SECTION.features[0].id);
  const activeFeature =
    CHATBOT_SECTION.features.find((item) => item.id === activeId) ??
    CHATBOT_SECTION.features[0];

  return (
    <section id="chatbot" className="border-y border-border bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-container px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-[14px] font-semibold text-brand">Our Current Project</p>
          <h2 className="mt-2 text-[clamp(1.85rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.02em] text-ink">
            {CHATBOT_SECTION.title}
          </h2>
          <p className="mt-4 text-[17px] leading-[1.65] text-ink-secondary">
            {CHATBOT_SECTION.intro}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Interactive numbered index (no repetitive card boxes) */}
          <div
            role="tablist"
            aria-label="WhatsApp chatbot key features"
            className="divide-y divide-border border-y border-border lg:col-span-5"
          >
            {CHATBOT_SECTION.features.map((feature) => {
              const isSelected = feature.id === activeFeature.id;
              return (
                <button
                  key={feature.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(feature.id)}
                  className={`ui-press ui-press--surface ui-focus group flex w-full items-start gap-4 px-4 py-5 text-left ${
                    isSelected
                      ? 'bg-canvas'
                      : 'bg-transparent hover:bg-surface-subtle/70'
                  }`}
                >
                  <span
                    className={`mt-0.5 font-mono text-[13px] font-medium ${
                      isSelected ? 'text-brand' : 'text-ink-muted'
                    }`}
                  >
                    {feature.number}
                  </span>
                  <span className="flex-1">
                    <span
                      className={`block text-[17px] font-semibold leading-snug ${
                        isSelected ? 'text-brand' : 'text-ink'
                      }`}
                    >
                      {feature.title}
                    </span>
                    <span className="mt-1.5 block text-[15px] leading-[1.55] text-ink-secondary">
                      {feature.description}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Live synced WhatsApp + Clinic Desk preview */}
          <div className="lg:sticky lg:top-24 lg:col-span-7">
            <WhatsAppPreview feature={activeFeature} />
          </div>
        </div>

        <p className="mt-8 border-t border-border pt-6 text-[13px] leading-[1.6] text-ink-muted">
          {CHATBOT_SECTION.disclaimer}
        </p>
      </div>
    </section>
  );
}
