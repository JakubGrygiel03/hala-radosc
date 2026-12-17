import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "dark" | "outline-light";

const variants: Record<Variant, string> = {
  primary:
    "bg-amarant text-white hover:bg-amarant-hover shadow-[0_1px_0_rgba(0,0,0,0.06)]",
  secondary:
    "bg-warm-white text-ink border border-border-light hover:border-ink/30",
  ghost: "bg-transparent text-ink hover:bg-ink/5",
  dark: "bg-iron text-paper border border-white/10 hover:bg-white/10",
  "outline-light":
    "bg-transparent text-paper border border-white/30 hover:bg-white/10",
};

type CommonProps = {
  children: React.ReactNode;
  className?: string;
  variant?: Variant;
};

type ButtonAsButton = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
};

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const { children, className, variant = "primary", ...rest } = props;

  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-[2px] px-5 py-3 text-sm font-semibold tracking-wide transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    className,
  );

  if ("href" in props && props.href) {
    const { href, target, rel, onClick } = props;
    const isExternalOrProtocol = /^(https?:|mailto:|tel:)/i.test(href);
    if (isExternalOrProtocol) {
      return (
        <a
          href={href}
          className={classes}
          target={target}
          rel={rel}
          onClick={onClick}
        >
          {children}
        </a>
      );
    }
    return (
      <Link
        href={href}
        className={classes}
        target={target}
        rel={rel}
        onClick={onClick}
      >
        {children}
      </Link>
    );
  }

  const buttonProps = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
