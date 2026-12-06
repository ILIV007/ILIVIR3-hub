import { type ReactNode, type MouseEventHandler } from "react";
import { Link } from "react-router-dom";

type Variant = "primary" | "outline" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  className?: string;
}

interface AnchorProps extends BaseProps {
  href: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  internal?: boolean;
}

interface LinkProps extends BaseProps {
  to: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}

interface ButtonProps extends BaseProps {
  href?: undefined;
  to?: undefined;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

type ButtonPropsUnion = AnchorProps | LinkProps | ButtonProps;

const base = "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/70 focus-visible:ring-offset-2 focus-visible:ring-offset-deep-navy disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "border border-accent-cyan bg-accent-cyan text-deep-navy hover:border-[#98f4e6] hover:bg-[#98f4e6]",
  outline: "border border-accent-cyan/60 text-accent-cyan hover:bg-accent-cyan/10",
  secondary: "border border-white/15 bg-white/5 text-white hover:bg-white/10",
  ghost: "text-navy-300 hover:bg-white/5 hover:text-white",
};

const sizes: Record<Size, string> = {
  sm: "min-h-10 px-3 text-sm",
  md: "min-h-11 px-4 text-sm",
  lg: "min-h-12 px-5 text-base",
};

function classes(variant: Variant, size: Size, className?: string) {
  return `${base} ${variants[variant]} ${sizes[size]} ${className || ""}`;
}

export function Button(props: ButtonPropsUnion) {
  const { children, variant = "primary", size = "md", icon, className } = props;

  if ("to" in props && props.to !== undefined) {
    const { to, onClick } = props as LinkProps;
    return (
      <Link to={to} onClick={onClick} className={classes(variant, size, className)}>
        {icon}
        {children}
      </Link>
    );
  }

  if ("href" in props && props.href !== undefined) {
    const { href, onClick, internal } = props as AnchorProps;
    const isExternal = !internal && (href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:"));
    const isHash = href.startsWith("#");
    const anchorProps = isExternal ? { target: "_blank" as const, rel: "noopener noreferrer" } : {};

    const handleClick: MouseEventHandler<HTMLAnchorElement> = (event) => {
      if (isHash) {
        event.preventDefault();
        document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      onClick?.(event);
    };

    return (
      <a href={href} onClick={handleClick} className={classes(variant, size, className)} {...anchorProps}>
        {icon}
        {children}
      </a>
    );
  }

  const { onClick, type = "button", disabled } = props as ButtonProps;
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes(variant, size, className)}>
      {icon}
      {children}
    </button>
  );
}
