import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonKind = "outline" | "ghost" | "filled";
type ButtonColor = "default" | "main" | "warning" | "wrong";
type ButtonSize = "tiny" | "small" | "medium" | "large" | "giant";

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  kind?: ButtonKind;
  color?: ButtonColor;
  size?: ButtonSize;
  className?: string;
  children?: ReactNode;
}

const Button = ({
  kind = "outline",
  color = "default",
  size = "medium",
  className = "",
  children,
  disabled = false,
  type = "button",
  ...props
}: ButtonProps) => {
  const sizeClass = sizes[size] ?? sizes.medium;
  const toneClass = disabled ? disabledStyles[kind] : styles[kind][color];
  const focusClass = disabled ? "" : focusRings[color];

  return (
    <button
      disabled={disabled}
      className={`inline-flex items-center justify-center transition-colors ${sizeClass} ${toneClass} ${focusClass} ${className}`}
      type={type}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;

const styles: Record<ButtonKind, Record<ButtonColor, string>> = {
  outline: {
    default: "bg-white border border-gray-200 text-text-base hover:bg-text-inverse active:bg-gray-100",
    main: "bg-white border border-gray-200 text-main hover:bg-radioactive-grass-50 active:bg-radioactive-grass-100",
    warning: "bg-white border border-gray-200 text-warning hover:bg-atomic-tangerine-50 active:bg-atomic-tangerine-100",
    wrong: "bg-white border border-gray-200 text-wrong hover:bg-brick-red-50 active:bg-brick-red-100",
  },
  ghost: {
    default: "bg-transparent border-none text-text-base hover:bg-text-inverse active:bg-gray-100",
    main: "bg-transparent border-none text-main hover:bg-radioactive-grass-50 active:bg-radioactive-grass-100",
    warning: "bg-transparent border-none text-warning hover:bg-atomic-tangerine-50 active:bg-atomic-tangerine-100",
    wrong: "bg-transparent border-none text-wrong hover:bg-brick-red-50 active:bg-brick-red-100",
  },
  filled: {
    default: "border-none bg-gray-100 text-gray-700 hover:bg-gray-150 active:bg-gray-200",
    main: "border-none bg-radioactive-grass-100 text-main-pressed hover:bg-radioactive-grass-200 active:bg-radioactive-grass-300",
    warning:
      "border-none bg-atomic-tangerine-100 text-warning-pressed hover:bg-atomic-tangerine-200 active:bg-atomic-tangerine-300",
    wrong: "border-none bg-brick-red-100 text-wrong-pressed hover:bg-brick-red-200 active:bg-brick-red-300",
  },
};

const disabledStyles: Record<ButtonKind, string> = {
  outline: "bg-white border border-gray-150 text-gray-300 cursor-not-allowed",
  ghost: "bg-transparent border-none text-gray-300 cursor-not-allowed",
  filled: "border-none bg-gray-100 text-gray-300 cursor-not-allowed",
};

const focusRings: Record<ButtonColor, string> = {
  default: "focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-300 focus-visible:ring-offset-1",
  main: "focus:outline-none focus-visible:ring-2 focus-visible:ring-main focus-visible:ring-offset-1",
  warning: "focus:outline-none focus-visible:ring-2 focus-visible:ring-warning focus-visible:ring-offset-1",
  wrong: "focus:outline-none focus-visible:ring-2 focus-visible:ring-wrong focus-visible:ring-offset-1",
};

const sizes: Record<ButtonSize, string> = {
  tiny: "h-10 rounded-md px-3 body-s-medium",
  small: "h-12 rounded-[6px] px-4 body-l-bold",
  medium: "h-14 rounded-[8px] px-5 body-l-bold",
  large: "h-14 rounded-[10px] px-6 title-m-bold",
  giant: "h-20 rounded-[10px] px-8 title-l-bold",
};
