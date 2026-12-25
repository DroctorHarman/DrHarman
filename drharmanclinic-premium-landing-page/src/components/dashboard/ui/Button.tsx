import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cx } from "@/lib/dashboard/cx";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "subtle";
export type ButtonSize = "sm" | "md" | "icon";

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-dash-control font-semibold transition-[background-color,color,border-color,box-shadow] duration-150 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-primary";

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-dash-primary-strong text-dash-on-primary shadow-sm hover:bg-dash-primary-ink",
  secondary:
    "border border-dash-line bg-dash-surface text-dash-ink-2 hover:border-dash-line-strong hover:bg-dash-surface-3 hover:text-dash-ink",
  ghost: "text-dash-muted hover:bg-dash-surface-3 hover:text-dash-ink",
  danger: "bg-dash-rose-soft text-dash-rose-ink hover:bg-dash-rose/20",
  subtle: "bg-dash-primary-soft text-dash-primary-ink hover:bg-dash-primary/20",
};

const SIZES: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-[12.5px]",
  md: "h-11 px-4 text-[13.5px]",
  icon: "size-10",
};

export function buttonClass(options: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}): string {
  const { variant = "primary", size = "md", className } = options;
  return cx(BASE, VARIANTS[variant], SIZES[size], className);
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function Button({ variant, size, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClass({ variant, size, className })} {...props} />;
}

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  prefetch?: boolean;
  "aria-label"?: string;
};

export function ButtonLink({
  href,
  children,
  variant,
  size,
  className,
  prefetch,
  ...rest
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      prefetch={prefetch}
      className={buttonClass({ variant, size, className })}
      {...rest}
    >
      {children}
    </Link>
  );
}
