import CTABanner from "@/components/sections/CTABanner";
import PixelIcon from "@/components/ui/PixelIcon";

interface ServiceCardProps {
  title: string;
  tagline: string;
  description: string;
  icon: string;
  features: string[];
  color: string;
}

const colorMap: Record<string, { bg: string; text: string }> = {
  primary: { bg: "bg-primary", text: "text-primary" },
  secondary: { bg: "bg-secondary", text: "text-secondary" },
  accent: { bg: "bg-accent", text: "text-accent" },
  warning: { bg: "bg-warning", text: "text-warning" },
};

export default function ServiceCard({
  title,
  tagline,
  description,
  icon,
  features,
  color,
}: ServiceCardProps) {
  const colors = colorMap[color] || colorMap.primary;

  return (
    <div className="bg-card brutal-border brutal-border-hover rounded-xl p-6 flex flex-col">
      <div
        className={`w-12 h-12 ${colors.bg} rounded-lg border-2 border-foreground flex items-center justify-center text-xl mb-4`}
      >
        <PixelIcon name={icon} className="w-6 h-6 text-primary-foreground" />
      </div>

      <h3 className="font-pixel text-xs sm:text-sm text-foreground mb-1">
        {title}
      </h3>
      <p className="text-sm font-medium text-foreground mb-3">{tagline}</p>
      <p className="text-sm text-foreground/70 mb-4 leading-relaxed flex-1">
        {description}
      </p>

      <ul className="space-y-1.5 mb-6">
        {features.slice(0, 4).map((feature) => (
          <li key={feature} className="flex items-center gap-2 text-xs text-foreground/70">
            <span className={`w-1.5 h-1.5 ${colors.bg} border border-foreground`} />
            {feature}
          </li>
        ))}
      </ul>

      <CTABanner href={`/services#${icon}`} variant="outline">
        Selengkapnya
      </CTABanner>
    </div>
  );
}
