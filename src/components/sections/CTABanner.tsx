import Link from "next/link";

interface CTABannerProps {
  href: string;
  variant?: "primary" | "secondary" | "outline";
  children: React.ReactNode;
}

export default function CTABanner({
  href,
  variant = "primary",
  children,
}: CTABannerProps) {
  const base =
    "inline-block px-6 py-3 text-sm font-semibold brutal-border-sm brutal-border-hover transition-all text-center";

  const variants = {
    primary: "bg-primary text-primary-foreground",
    secondary: "bg-background text-foreground",
    outline: "bg-background text-foreground hover:bg-muted",
  };

  return (
    <Link href={href} className={`${base} ${variants[variant]}`}>
      {children}
    </Link>
  );
}
