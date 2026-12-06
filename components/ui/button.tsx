import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

const buttonVariants = cva(
  "group relative inline-flex items-center justify-center gap-2 rounded-[6px] " +
    "font-medium transition-colors duration-150 ease-[var(--ease-emphasized)] " +
    "disabled:pointer-events-none disabled:opacity-60 " +
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 " +
    "focus-visible:ring-offset-[color:var(--color-surface)] focus-visible:ring-[color:var(--color-brand-400)]",
  {
    variants: {
      variant: {
        primary:
          "bg-[color:var(--color-brand-400)] text-[color:var(--color-canvas-950)] " +
          "hover:bg-[color:var(--color-brand-300)]",
        secondary:
          "bg-transparent text-[color:var(--color-text)] border border-[color:var(--color-border-strong)] " +
          "hover:border-[color:var(--color-canvas-400)]",
        ghost:
          "text-[color:var(--color-text-muted)] hover:text-[color:var(--color-text)]",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-5 text-[15px]",
        lg: "h-12 px-5 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

type ButtonVariants = VariantProps<typeof buttonVariants>;

type CommonProps = ButtonVariants & {
  className?: string;
  children: React.ReactNode;
  withArrow?: boolean;
};

type ButtonProps = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export function Button({
  className,
  variant,
  size,
  withArrow,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      {...rest}
    >
      {children}
      {withArrow ? (
        <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      ) : null}
    </button>
  );
}

type ButtonLinkProps = CommonProps &
  Omit<React.ComponentProps<typeof Link>, "className" | "children">;

export function ButtonLink({
  className,
  variant,
  size,
  withArrow,
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(buttonVariants({ variant, size }), className)}
      {...rest}
    >
      {children}
      {withArrow ? (
        <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      ) : null}
    </Link>
  );
}
