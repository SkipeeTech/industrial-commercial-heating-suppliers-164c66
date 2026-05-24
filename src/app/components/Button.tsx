import React, { useState } from "react";

export function Button({
  children,
  variant = "primary",
  size = "md",
  config,
  style: styleOverride,
  disableHover,
  ...props
}: any) {
  const [isHovered, setIsHovered] = useState(false);

  const baseStyles: React.CSSProperties = {
    fontWeight: 600,
    border: "none",
    cursor: "pointer",
    transition:
      "box-shadow 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94), background-color 0.2s ease",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
  };

  const variantStyles: Record<string, React.CSSProperties> = {
    primary: {
      background: "var(--accent)",
      color: "var(--button-primary-text, #ffffff)",
      boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
    },
    secondary: {
      background: "transparent",
      color: "var(--accent)",
      border: "2px solid var(--accent)",
    },
    ghost: {
      background: "transparent",
      color: "var(--text)",
      opacity: 0.9,
    },
  };

  const sizeStyles: Record<string, React.CSSProperties> = {
    sm: {
      padding: "8px 16px",
      fontSize: "14px",
      borderRadius: "var(--radius-sm)",
    },
    md: {
      padding: "12px 24px",
      fontSize: "16px",
      borderRadius: "var(--radius-md)",
    },
    lg: {
      padding: "16px 32px",
      fontSize: "18px",
      borderRadius: "var(--radius-lg)",
    },
  };

  // Hover effects (disabled when disableHover is true)
  const hoverStyles: React.CSSProperties = !disableHover && isHovered
    ? variant === "primary"
      ? {
          boxShadow: "0 8px 26px rgba(0, 0, 0, 0.14)",
        }
      : variant === "secondary"
      ? {
          background: "color-mix(in srgb, var(--accent) 10%, transparent)",
          boxShadow: "0 6px 18px rgba(0, 0, 0, 0.1)",
        }
      : {
          opacity: 1,
          color: "var(--text)",
        }
    : {};

  const computedStyle = {
    ...baseStyles,
    ...variantStyles[variant],
    ...sizeStyles[size],
    ...hoverStyles,
  };

  const mergedStyle: React.CSSProperties = {
    ...computedStyle,
    ...(styleOverride || {}),
  };

  if (variant === "secondary") {
    if (styleOverride?.color === undefined) {
      mergedStyle.color = "var(--accent)";
    }
    if (
      styleOverride?.border === undefined &&
      styleOverride?.borderColor === undefined &&
      styleOverride?.borderWidth === undefined
    ) {
      mergedStyle.border = "2px solid var(--accent)";
    }
  }

  return (
    <button
      style={mergedStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      {...props}
    >
      {children}
    </button>
  );
}
