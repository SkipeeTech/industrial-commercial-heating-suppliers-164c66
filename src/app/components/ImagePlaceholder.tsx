// Image component for copy-safe imagery
export function ImagePlaceholder({
  gradient,
  aspectRatio = "16/9",
  borderRadius = "var(--radius-lg)",
  className = "",
  style,
  ...props
}: {
  gradient?: string;
  aspectRatio?: string;
  borderRadius?: string;
  className?: string;
  style?: React.CSSProperties;
  [key: string]: any;
}) {
  return (
    <div
      className={`border border-[var(--stroke)] ${className}`}
      style={{
        aspectRatio,
        borderRadius,
        background: gradient,
        ...style,
      }}
      {...props}
    />
  );
}
