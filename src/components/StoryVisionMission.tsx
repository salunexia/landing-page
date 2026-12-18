import { Check } from 'lucide-react';
import { STORY_CONTENT } from '../data/salunexiaContent';

export function StoryVisionMission() {
  return (
    <section id="our-story" className="border-t border-border bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-container px-5 sm:px-8">
        {/* Our Story */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="text-[clamp(1.85rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.02em] text-ink">
              {STORY_CONTENT.title}
            </h2>
            <p className="mt-3 font-mono text-[13px] font-medium text-brand">
              {STORY_CONTENT.founded}
            </p>

            <div className="mt-8 space-y-4 border-t border-border pt-6">
              {STORY_CONTENT.founders.map((founder) => (
                <div key={founder.name}>
                  <p className="text-[15px] font-semibold text-ink">{founder.name}</p>
                  <p className="text-[14px] text-ink-muted">{founder.role}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5 text-[17px] leading-[1.7] text-ink-secondary lg:col-span-8">
            {STORY_CONTENT.paragraphs.map((paragraph, index) => (
              <p key={index} className={index === 0 ? 'text-[19px] font-medium text-ink' : ''}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="mt-20 grid grid-cols-1 gap-12 border-t border-border pt-16 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h3 className="text-[15px] font-semibold text-brand">
              {STORY_CONTENT.visionTitle}
            </h3>
            <p className="mt-3 text-[clamp(1.45rem,2.4vw,1.9rem)] font-semibold leading-[1.3] tracking-[-0.015em] text-ink">
              {STORY_CONTENT.visionText}
            </p>
          </div>

          <div className="lg:col-span-7">
            <h3 className="text-[15px] font-semibold text-brand">
              {STORY_CONTENT.missionTitle}
            </h3>
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {STORY_CONTENT.missions.map((mission) => (
                <li key={mission} className="flex items-start gap-3.5 py-4">
                  <span
                    className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-care-soft text-care-deep"
                    aria-hidden="true"
                  >
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                  </span>
                  <span className="text-[16px] leading-[1.55] text-ink">{mission}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
