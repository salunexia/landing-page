import { WHY_WHATSAPP } from '../data/salunexiaContent';

export function WhyWhatsApp() {
  return (
    <section id="why-whatsapp" className="bg-canvas py-20 sm:py-28">
      <div className="mx-auto max-w-container px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <h2 className="text-[clamp(1.85rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.02em] text-ink">
              {WHY_WHATSAPP.title}
            </h2>
            <p className="mt-5 text-[22px] font-semibold leading-[1.35] tracking-[-0.015em] text-brand">
              {WHY_WHATSAPP.statement}
            </p>
            <p className="mt-4 text-[16px] leading-[1.65] text-ink-secondary">
              {WHY_WHATSAPP.intro}
            </p>
          </div>

          <div className="lg:col-span-7">
            <dl className="divide-y divide-border border-y border-border">
              {WHY_WHATSAPP.advantages.map((item, idx) => (
                <div
                  key={item.title}
                  className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <dt className="flex items-baseline gap-3 sm:col-span-5">
                    <span className="font-mono text-[13px] font-medium text-care">
                      0{idx + 1}
                    </span>
                    <span className="text-[18px] font-semibold text-ink">
                      {item.title}
                    </span>
                  </dt>
                  <dd className="text-[16px] leading-[1.6] text-ink-secondary sm:col-span-7">
                    {item.description}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
