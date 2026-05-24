export function Card({ children, ...props }: any) {
  return (
    <div
      style={{
        background: "var(--surface)",
        border: "1px solid var(--stroke)",
        borderRadius: "var(--radius-lg)",
        padding: "var(--spacing-lg)",
      }}
      {...props}
    >
      {children}
    </div>
  );
}
