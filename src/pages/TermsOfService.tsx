import { ArrowLeft } from 'lucide-react';
import { CONTACT_CONTENT } from '../data/salunexiaContent';

interface TermsOfServiceProps {
  onNavigate: (path: string) => void;
}

export function TermsOfService({ onNavigate }: TermsOfServiceProps) {
  return (
    <article className="bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="ui-link ui-focus inline-flex items-center gap-2 text-[14px] font-semibold text-brand"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </a>

        <header className="mt-8 border-b border-border pb-8">
          <p className="font-mono text-[13px] font-medium text-brand">Legal Documentation</p>
          <h1 className="mt-2 text-[clamp(2rem,3.5vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.02em] text-ink">
            Terms of Service
          </h1>
          <p className="mt-3 text-[14px] text-ink-muted">
            Last updated: December 24, 2026 &middot; {CONTACT_CONTENT.company} (Salunexia)
          </p>
        </header>

        <div className="mt-10 space-y-8 text-[16px] leading-[1.7] text-ink-secondary">
          <section>
            <h2 className="text-[20px] font-bold text-ink">1. Acceptance of Terms</h2>
            <p className="mt-3">
              By accessing <span className="font-mono text-[15px] text-ink">https://www.salunexia.id</span> or using the
              software and services provided by {CONTACT_CONTENT.company} (&ldquo;Salunexia&rdquo;), you agree to be
              bound by these Terms of Service. If you are using our services on behalf of a healthcare clinic or
              organization, you represent that you have authority to bind that organization.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-bold text-ink">2. Description of Service &amp; Non-Medical Disclaimer</h2>
            <p className="mt-3">
              Salunexia provides a Software-as-a-Service (SaaS) platform for WhatsApp-based clinic administration,
              including patient registration, appointment scheduling, visit reminders, and structured administrative
              handoffs to clinic staff.
            </p>
            <p className="mt-3">
              <strong className="text-ink">No Medical Advice:</strong> Salunexia is a communication and administrative
              automation technology provider, not a healthcare provider. Our chatbot does not provide medical advice,
              automated clinical diagnosis, treatment recommendations, or prescription drug sales. All clinical decisions
              remain solely the responsibility of licensed healthcare practitioners at the respective clinic.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-bold text-ink">3. Clinic &amp; User Responsibilities</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                Clinics must obtain valid patient opt-in consent before initiating WhatsApp messages, in accordance with
                WhatsApp Business Messaging Policy and applicable regulations.
              </li>
              <li>
                Clients are responsible for maintaining accurate clinic schedules, doctor availability, and operational
                information configured in the platform.
              </li>
              <li>
                You agree not to use Salunexia to send spam, unauthorized promotions, or prohibited content under Meta
                Commerce and Healthcare policies.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-[20px] font-bold text-ink">4. Meta &amp; WhatsApp Platform Compliance</h2>
            <p className="mt-3">
              Use of Salunexia&rsquo;s WhatsApp automation features requires compliance with Meta&rsquo;s Platform Terms,
              WhatsApp Business Terms of Service, and WhatsApp Business Messaging Policy. Salunexia reserves the right to
              suspend or restrict access if a connected account violates Meta policies or applicable law.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-bold text-ink">5. Intellectual Property</h2>
            <p className="mt-3">
              All software, user interfaces, trademarks, logos, and content on this website are the intellectual property
              of {CONTACT_CONTENT.company} or its licensors. You may not copy, reverse engineer, or redistribute our
              platform without prior written consent.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-bold text-ink">6. Limitation of Liability</h2>
            <p className="mt-3">
              To the maximum extent permitted by applicable law, Salunexia provides the website and software on an
              &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis. {CONTACT_CONTENT.company} shall not be liable
              for any indirect, incidental, or consequential damages, or for clinical outcomes arising from medical
              services delivered by third-party clinics.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-bold text-ink">7. Governing Law</h2>
            <p className="mt-3">
              These Terms of Service are governed by and construed in accordance with the laws of the Republic of
              Indonesia.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-bold text-ink">8. Contact Information</h2>
            <div className="mt-3 rounded-card border border-border bg-surface p-5 text-[15px] text-ink">
              <p className="font-semibold">{CONTACT_CONTENT.company}</p>
              <p className="mt-1 text-ink-secondary">{CONTACT_CONTENT.address}</p>
              <p className="mt-2 font-mono text-[14px]">
                Email:{' '}
                <a href={CONTACT_CONTENT.emailHref} className="ui-link text-brand">
                  {CONTACT_CONTENT.email}
                </a>
              </p>
              <p className="mt-1 font-mono text-[14px]">
                Phone:{' '}
                <a href={CONTACT_CONTENT.phoneHref} className="ui-link text-brand">
                  {CONTACT_CONTENT.phoneDisplay}
                </a>
              </p>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
