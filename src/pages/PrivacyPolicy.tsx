import { ArrowLeft } from 'lucide-react';
import { CONTACT_CONTENT } from '../data/salunexiaContent';

interface PrivacyPolicyProps {
  onNavigate: (path: string) => void;
}

export function PrivacyPolicy({ onNavigate }: PrivacyPolicyProps) {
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
            Privacy Policy
          </h1>
          <p className="mt-3 text-[14px] text-ink-muted">
            Last updated: December 24, 2026 &middot; {CONTACT_CONTENT.company} (Salunexia)
          </p>
        </header>

        <div className="mt-10 space-y-8 text-[16px] leading-[1.7] text-ink-secondary">
          <section>
            <h2 className="text-[20px] font-bold text-ink">1. Introduction</h2>
            <p className="mt-3">
              {CONTACT_CONTENT.company} (&ldquo;Salunexia&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) provides
              WhatsApp-based administrative chatbot and workflow automation software for healthcare clinics. This Privacy
              Policy explains how we collect, use, process, and protect information when you visit{' '}
              <span className="font-mono text-[15px] text-ink">https://www.salunexia.id</span> or interact with services
              powered by the Salunexia platform.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-bold text-ink">2. Information We Collect</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong className="text-ink">Clinic &amp; Business Contact Information:</strong> Name, clinic or company
                name, phone number, WhatsApp Business number, email address, and business inquiry details submitted
                directly to our team.
              </li>
              <li>
                <strong className="text-ink">WhatsApp Messaging &amp; Workflow Data:</strong> When a clinic uses
                Salunexia&rsquo;s automated assistant, we process messages, phone numbers, appointment preferences, and
                pre-visit administrative intake details sent by patients solely on behalf of that clinic.
              </li>
              <li>
                <strong className="text-ink">Technical &amp; Usage Logs:</strong> Standard server and API logs (such as
                timestamps, message delivery statuses, and error diagnostics) required to keep the service secure and
                reliable.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-[20px] font-bold text-ink">
              3. WhatsApp Business API &amp; Meta Platform Integration
            </h2>
            <p className="mt-3">
              Salunexia integrates with the official <strong className="text-ink">WhatsApp Business Platform</strong>{' '}
              operated by <strong className="text-ink">Meta Platforms, Inc.</strong> Message transmission and delivery
              between patients and clinics occur through Meta&rsquo;s WhatsApp infrastructure and are also subject to
              WhatsApp&rsquo;s own Privacy Policy and Terms of Service.
            </p>
            <p className="mt-3">
              We act as a technology service provider (data processor) for our healthcare clinic clients. We process
              WhatsApp message content and metadata strictly to execute clinic-authorized administrative tasks—such as
              patient registration, appointment scheduling, visit reminders, and clinic desk handoffs. Salunexia does not
              sell personal data or use patient conversations for third-party advertising.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-bold text-ink">4. How We Use Information</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>To operate, maintain, and deliver WhatsApp clinic automation workflows.</li>
              <li>To respond to business inquiries, onboarding requests, and technical support tickets.</li>
              <li>To monitor system uptime, prevent abuse, and comply with Meta Platform Terms and applicable laws.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-[20px] font-bold text-ink">5. Data Security &amp; Retention</h2>
            <p className="mt-3">
              We implement industry-standard technical and organizational safeguards, including encrypted HTTPS/TLS
              transport and access-controlled cloud infrastructure, to protect data against unauthorized access or
              disclosure. We retain personal and messaging data only for as long as necessary to fulfill the
              administrative purposes authorized by the clinic or as required by Indonesian law.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-bold text-ink">6. Data Sharing</h2>
            <p className="mt-3">
              We do not sell or rent personal information. Data may be shared only with: (a) the specific healthcare
              clinic with which a patient is communicating; (b) Meta Platforms, Inc. as required to deliver messages via
              the WhatsApp Business API; (c) trusted cloud infrastructure providers bound by confidentiality
              obligations; or (d) government authorities when required by valid legal process.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-bold text-ink">7. Your Rights &amp; Data Deletion</h2>
            <p className="mt-3">
              You have the right to request access to, correction of, or deletion of your personal data processed by
              Salunexia. If you are a patient communicating with a specific clinic, please contact that clinic directly
              or reach out to us and we will coordinate your request with the relevant clinic administrator.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-bold text-ink">8. Contact Us</h2>
            <p className="mt-3">
              For privacy questions or data deletion requests, please contact:
            </p>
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
