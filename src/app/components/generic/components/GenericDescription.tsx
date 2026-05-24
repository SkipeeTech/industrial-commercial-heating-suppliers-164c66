import React from "react";

export function GenericDescription({
  description,
  className = "",
}: {
  description: string;
  className?: string;
}) {
  const chunks = description
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  if (chunks.length <= 1) {
    return <p className={className}>{description}</p>;
  }

  return (
    <div className={className ? `flex flex-col gap-4 ${className}` : "flex flex-col gap-4"}>
      {chunks.map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
    </div>
  );
}
