import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "dark";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-ember-600 text-white shadow-[0_8px_24px_-10px_rgba(238,95,7,0.8)] hover:bg-ember-700 hover:shadow-[0_12px_28px_-10px_rgba(238,95,7,0.85)] active:bg-ember-800",
  secondary:
    "border border-ink-200 bg-white/90 text-ink-800 shadow-sm hover:border-ink-300 hover:bg-white dark:border-white/15 dark:bg-white/[0.06] dark:text-ink-100 dark:hover:border-white/25 dark:hover:bg-white/[0.1]",
  ghost:
    "text-ink-700 hover:bg-ink-100/80 hover:text-ink-950 dark:text-ink-300 dark:hover:bg-white/[0.07] dark:hover:text-white",
  dark: "bg-ink-950 text-white shadow-lg hover:bg-ink-900 dark:bg-white dark:text-ink-950 dark:hover:bg-ink-100",
};

const sizes: Record<Size, string> = {
  sm: "h-9 gap-1.5 rounded-lg px-3.5 text-[0.8125rem]",
  md: "h-11 gap-2 rounded-xl px-5 text-sm",
  lg: "h-12 gap-2.5 rounded-xl px-6 text-[0.9375rem]",
};

const base =
  "inline-flex select-none items-center justify-center font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:cursor-not-allowed disabled:opacity-60 dark:focus-visible:ring-offset-[#0d0b09] active:translate-y-px";

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> & { href?: undefined };

type ButtonAsLink = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  "aria-label"?: string;
};

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className, children } = props;
  const classes = cn(base, variants[variant], sizes[size], className);

  if (props.href !== undefined) {
    const { href, target, rel, onClick, "aria-label": ariaLabel } = props;
    return (
      <a href={href} target={target} rel={rel} onClick={onClick} aria-label={ariaLabel} className={classes}>
        {children}
      </a>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, ...rest } = props;
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
