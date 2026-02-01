'use strict';

var jsxRuntime = require('react/jsx-runtime');

// src/nawora.tsx
var sizeStyles = {
  sm: { fontSize: 12, padding: "8px 10px", borderRadius: 10 },
  md: { fontSize: 14, padding: "10px 12px", borderRadius: 12 },
  lg: { fontSize: 16, padding: "12px 14px", borderRadius: 14 }
};
function variantStyles(variant, disabled) {
  const common = {
    borderWidth: 1,
    borderStyle: "solid"
  };
  if (disabled) {
    return {
      ...common,
      cursor: "not-allowed",
      opacity: 0.6,
      background: "#f3f4f6",
      color: "#6b7280",
      borderColor: "#e5e7eb"
    };
  }
  switch (variant) {
    case "outline":
      return {
        ...common,
        background: "transparent",
        color: "#111827",
        borderColor: "#d1d5db"
      };
    case "ghost":
      return {
        ...common,
        background: "transparent",
        color: "#111827",
        borderColor: "transparent"
      };
    case "solid":
    default:
      return {
        ...common,
        background: "#111827",
        color: "#ffffff",
        borderColor: "#111827"
      };
  }
}
function Nawora({
  label,
  variant = "solid",
  size = "md",
  disabled = false,
  onClick,
  style,
  className,
  "data-testid": dataTestId
}) {
  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    userSelect: "none",
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"',
    fontWeight: 600,
    lineHeight: 1,
    letterSpacing: 0.2,
    cursor: disabled ? "not-allowed" : "pointer",
    transition: "transform 120ms ease, filter 120ms ease, background-color 120ms ease, border-color 120ms ease",
    outline: "none"
  };
  return /* @__PURE__ */ jsxRuntime.jsx(
    "button",
    {
      type: "button",
      className,
      disabled,
      onClick: disabled ? void 0 : onClick,
      "data-testid": dataTestId,
      style: {
        ...base,
        ...sizeStyles[size],
        ...variantStyles(variant, disabled),
        ...style
      },
      onMouseDown: (e) => {
        if (!disabled) e.currentTarget.style.transform = "scale(0.98)";
      },
      onMouseUp: (e) => {
        e.currentTarget.style.transform = "scale(1)";
      },
      onMouseLeave: (e) => {
        e.currentTarget.style.transform = "scale(1)";
      },
      children: label
    }
  );
}

exports.Nawora = Nawora;
//# sourceMappingURL=index.cjs.map
//# sourceMappingURL=index.cjs.map