import * as React from "react";

export type NaworaVariant = "solid" | "outline" | "ghost";
export type NaworaSize = "sm" | "md" | "lg";

export type NaworaProps = {
  /**
   * Texto exibido no botão.
   */
  label: string;
  /**
   * Variação visual do botão.
   * @default "solid"
   */
  variant?: NaworaVariant;
  /**
   * Tamanho do botão.
   * @default "md"
   */
  size?: NaworaSize;
  /**
   * Desabilita interação.
   * @default false
   */
  disabled?: boolean;
  /**
   * Callback de clique.
   */
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  /**
   * Permite sobrescrever estilos.
   */
  style?: React.CSSProperties;
  /**
   * Classe CSS extra.
   */
  className?: string;
  /**
   * Atributo data-testid para testes.
   */
  "data-testid"?: string;
};

const sizeStyles: Record<NaworaSize, React.CSSProperties> = {
  sm: { fontSize: 12, padding: "8px 10px", borderRadius: 10 },
  md: { fontSize: 14, padding: "10px 12px", borderRadius: 12 },
  lg: { fontSize: 16, padding: "12px 14px", borderRadius: 14 }
};

function variantStyles(variant: NaworaVariant, disabled: boolean): React.CSSProperties {
  const common: React.CSSProperties = {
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

/**
 * Nawora: um botão minimalista e acessível.
 */
export function Nawora({
  label,
  variant = "solid",
  size = "md",
  disabled = false,
  onClick,
  style,
  className,
  "data-testid": dataTestId
}: NaworaProps) {
  const base: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    userSelect: "none",
    fontFamily:
      'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"',
    fontWeight: 600,
    lineHeight: 1,
    letterSpacing: 0.2,
    cursor: disabled ? "not-allowed" : "pointer",
    transition: "transform 120ms ease, filter 120ms ease, background-color 120ms ease, border-color 120ms ease",
    outline: "none"
  };

  return (
    <button
      type="button"
      className={className}
      disabled={disabled}
      onClick={disabled ? undefined : onClick}
      data-testid={dataTestId}
      style={{
        ...base,
        ...sizeStyles[size],
        ...variantStyles(variant, disabled),
        ...style
      }}
      onMouseDown={(e) => {
        if (!disabled) e.currentTarget.style.transform = "scale(0.98)";
      }}
      onMouseUp={(e) => {
        e.currentTarget.style.transform = "scale(1)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
      }}
    >
      {label}
    </button>
  );
}

