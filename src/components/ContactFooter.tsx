import { useState } from "react";
import { Check, Copy, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { CONTACT_CONTENT } from "../data/salunexiaContent";

interface ContactFooterProps {
  onNavigate?: (path: string) => void;
}

export function ContactFooter({ onNavigate }: ContactFooterProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleLegalClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      // Fallback: leave link clickable if clipboard is unavailable
    }
  };

  return (
    <footer id="contact" className="bg-brand-deep text-white">
      <div className="mx-auto max-w-container px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Closing action & office identity */}
          <div className="lg:col-span-5">
            <h2 className="text-[clamp(1.85rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.02em] text-white">
              {CONTACT_CONTENT.title}
            </h2>
            <p className="mt-4 max-w-md text-[16px] leading-[1.65] text-white/80">
              {CONTACT_CONTENT.lead}
            </p>

            <div className="mt-10 border-t border-white/15 pt-6">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-1 h-4 w-4 flex-none text-care-soft"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[15px] font-semibold text-white">
                    {CONTACT_CONTENT.company}
                  </p>
                  <p className="mt-1 text-[14px] leading-[1.6] text-white/75">
                    {CONTACT_CONTENT.address}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Direct clickable & copyable contact rows */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-white/15 border-y border-white/15">
              {/* WhatsApp / Mobile */}
              <div className="flex flex-wrap items-center justify-between gap-4 py-5">
                <div className="flex items-center gap-4">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-control bg-white/10 text-care-soft"
                    aria-hidden="true"
                  >
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[13px] text-white/65">
                      WhatsApp & Mobile
                    </p>
                    <a
                      href={CONTACT_CONTENT.whatsappHref}
                      className="ui-link ui-focus font-mono text-[17px] font-medium text-white"
                    >
                      {CONTACT_CONTENT.whatsappDisplay}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy("whatsapp", CONTACT_CONTENT.whatsappDisplay)
                  }
                  className="ui-press ui-press--on-dark ui-focus inline-flex h-9 items-center gap-2 rounded-control border border-white/20 bg-white/5 px-3 text-[13px] font-medium text-white hover:bg-white/10"
                  aria-label="Copy WhatsApp number"
                >
                  <span
                    className="ui-swap"
                    data-swapped={copiedKey === "whatsapp"}
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <Check
                      className="h-3.5 w-3.5 text-care-soft"
                      aria-hidden="true"
                    />
                  </span>
                  <span>{copiedKey === "whatsapp" ? "Copied" : "Copy"}</span>
                </button>
              </div>

              {/* Office Phone */}
              <div className="flex flex-wrap items-center justify-between gap-4 py-5">
                <div className="flex items-center gap-4">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-control bg-white/10 text-care-soft"
                    aria-hidden="true"
                  >
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[13px] text-white/65">
                      Office Telephone
                    </p>
                    <a
                      href={CONTACT_CONTENT.phoneHref}
                      className="ui-link ui-focus font-mono text-[17px] font-medium text-white"
                    >
                      {CONTACT_CONTENT.phoneDisplay}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy("phone", CONTACT_CONTENT.phoneDisplay)
                  }
                  className="ui-press ui-press--on-dark ui-focus inline-flex h-9 items-center gap-2 rounded-control border border-white/20 bg-white/5 px-3 text-[13px] font-medium text-white hover:bg-white/10"
                  aria-label="Copy office telephone number"
                >
                  <span
                    className="ui-swap"
                    data-swapped={copiedKey === "phone"}
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <Check
                      className="h-3.5 w-3.5 text-care-soft"
                      aria-hidden="true"
                    />
                  </span>
                  <span>{copiedKey === "phone" ? "Copied" : "Copy"}</span>
                </button>
              </div>

              {/* Email */}
              <div className="flex flex-wrap items-center justify-between gap-4 py-5">
                <div className="flex items-center gap-4">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-control bg-white/10 text-care-soft"
                    aria-hidden="true"
                  >
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[13px] text-white/65">Email</p>
                    <a
                      href={CONTACT_CONTENT.emailHref}
                      className="ui-link ui-focus font-mono text-[17px] font-medium text-white"
                    >
                      {CONTACT_CONTENT.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("email", CONTACT_CONTENT.email)}
                  className="ui-press ui-press--on-dark ui-focus inline-flex h-9 items-center gap-2 rounded-control border border-white/20 bg-white/5 px-3 text-[13px] font-medium text-white hover:bg-white/10"
                  aria-label="Copy email address"
                >
                  <span
                    className="ui-swap"
                    data-swapped={copiedKey === "email"}
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <Check
                      className="h-3.5 w-3.5 text-care-soft"
                      aria-hidden="true"
                    />
                  </span>
                  <span>{copiedKey === "email" ? "Copied" : "Copy"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom legal bar */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 text-[13px] text-white/65 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <img
              src="/logo.jpeg"
              alt="Salunexia"
              width={26}
              height={26}
              className="h-6 w-6 rounded bg-white object-contain p-0.5"
            />
            <span>
              &copy; {new Date().getFullYear()} Salunexia &middot;{" "}
              {CONTACT_CONTENT.company}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="/privacy-policy"
              onClick={(e) => handleLegalClick(e, "/privacy-policy")}
              className="ui-link ui-focus hover:text-white"
            >
              Privacy Policy
            </a>
            <a
              href="/terms-of-service"
              onClick={(e) => handleLegalClick(e, "/terms-of-service")}
              className="ui-link ui-focus hover:text-white"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
