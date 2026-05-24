const CTA_BUTTON_CLASS =
  "font-[family-name:var(--font-family)] inline-block text-sm font-semibold text-[var(--accent)] no-underline hover:opacity-90 bg-transparent border-0 cursor-pointer p-0";

interface AboutSectionInlineCtaProps {
  show: boolean;
  label: string;
  onClick: () => void;
}

export function AboutSectionInlineCta({
  show,
  label,
  onClick,
}: AboutSectionInlineCtaProps) {
  if (!show || !label.trim()) return null;

  return (
    <button type="button" onClick={onClick} className={CTA_BUTTON_CLASS}>
      {label} →
    </button>
  );
}
