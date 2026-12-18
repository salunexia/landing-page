import { CheckCheck, ClipboardCheck, MessageCircle } from 'lucide-react';
import type { ChatbotFeature } from '../data/salunexiaContent';

interface WhatsAppPreviewProps {
  feature: ChatbotFeature;
  compact?: boolean;
}

export function WhatsAppPreview({ feature, compact = false }: WhatsAppPreviewProps) {
  const displayedMessages = compact ? feature.messages.slice(0, 3) : feature.messages;

  return (
    <div className="overflow-hidden rounded-device border border-border bg-canvas shadow-[0_12px_40px_-16px_rgba(46,16,101,0.12)]">
      {/* Top bar: WhatsApp channel header */}
      <div className="flex items-center justify-between border-b border-border bg-surface px-5 py-3.5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-white">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <p className="text-[14px] font-semibold leading-tight text-ink">
              Salunexia Clinic Assistant
            </p>
            <p className="mt-0.5 text-[12px] text-ink-muted">
              WhatsApp · {feature.patientName}
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-care-soft px-2.5 py-1 font-mono text-[11px] font-medium text-care-deep">
          {feature.clinicRecord.queueCode}
        </span>
      </div>

      {/* Conversation thread */}
      <div
        key={feature.id}
        className="space-y-3 bg-canvas px-5 py-5"
        aria-live="polite"
      >
        {displayedMessages.map((msg, idx) => {
          const isBot = msg.sender === 'bot';
          return (
            <div
              key={msg.id}
              style={{ animationDelay: `${idx * 65}ms` }}
              className={`msg-enter flex ${isBot ? 'justify-start' : 'justify-end'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[14px] leading-[1.5] ${
                  isBot
                    ? 'rounded-tl-sm border border-border bg-surface text-ink'
                    : 'rounded-tr-sm bg-brand text-white'
                }`}
              >
                <p>{msg.text}</p>
                <div
                  className={`mt-1 flex items-center justify-end gap-1 font-mono text-[11px] ${
                    isBot ? 'text-ink-muted' : 'text-white/75'
                  }`}
                >
                  <span>{msg.time}</span>
                  {!isBot && (
                    <CheckCheck
                      className="h-3.5 w-3.5 text-care-soft"
                      aria-hidden="true"
                    />
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Clinic Desk Handoff Strip */}
      <div className="border-t border-border bg-surface px-5 py-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[13px] font-semibold text-ink">
            <ClipboardCheck className="h-4 w-4 text-care" aria-hidden="true" />
            <span>Clinic Desk Summary</span>
          </div>
          <span className="rounded-md bg-brand-soft px-2 py-0.5 text-[12px] font-semibold text-brand">
            {feature.clinicRecord.status}
          </span>
        </div>

        <dl className="mt-3 grid grid-cols-1 gap-x-4 gap-y-2 border-t border-border/80 pt-3 sm:grid-cols-3">
          {feature.clinicRecord.fields.map((field) => (
            <div key={field.label}>
              <dt className="text-[11px] font-medium text-ink-muted">{field.label}</dt>
              <dd className="mt-0.5 text-[13px] font-medium text-ink">{field.value}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-3 text-[12px] text-ink-secondary">
          {feature.clinicRecord.nextStep}
        </p>
      </div>
    </div>
  );
}
