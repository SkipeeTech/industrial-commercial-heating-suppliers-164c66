import React from "react";
import { ClipboardList, Mail, Send } from "lucide-react";

const steps = [
  {
    Icon: Send,
    title: "You send",
    body: "Share your message and any photos.",
  },
  {
    Icon: ClipboardList,
    title: "We review",
    body: "We look at your selection and notes.",
  },
  {
    Icon: Mail,
    title: "We reply",
    body: "You hear from us with next steps or a tailored quote.",
  },
] as const;

export function EnquiryJourneyAside({ onStartOver }: { onStartOver: () => void }) {
  return (
    <div className="relative z-[1] flex w-full flex-col text-left">
      <h3 className="text-center text-xs font-bold font-[family-name:var(--font-family)] uppercase tracking-[0.05em] text-[color-mix(in_srgb,var(--text)_55%,var(--bg))]">
        What happens next
      </h3>
      <ul className="mt-4 flex flex-col gap-3.5">
        {steps.map(({ Icon, title, body }) => (
          <li key={title} className="flex gap-3">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[color-mix(in_srgb,var(--accent)_28%,var(--stroke))] bg-[color-mix(in_srgb,var(--accent)_8%,var(--surface))] text-[var(--accent)]">
              <Icon size={16} strokeWidth={2} aria-hidden />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold font-[family-name:var(--font-family)] text-[var(--text)]">
                {title}
              </span>
              <span className="mt-0.5 block text-xs font-[family-name:var(--font-family)] leading-snug text-[color-mix(in_srgb,var(--text)_62%,var(--bg))]">
                {body}
              </span>
            </span>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="mt-6 text-center text-sm font-semibold font-[family-name:var(--font-family)] text-[var(--accent)] underline-offset-4 transition-opacity hover:opacity-90 hover:underline sm:mt-8"
        onClick={onStartOver}
      >
        Start over
      </button>
    </div>
  );
}
