interface PortfolioCardProps {
  title: string;
  category: string;
  client: string;
  description: string;
  tags: string[];
}

export default function PortfolioCard({
  title,
  category,
  client,
  description,
  tags,
}: PortfolioCardProps) {
  return (
    <div className="bg-card brutal-border brutal-border-hover rounded-xl overflow-hidden">
      <div className="h-48 bg-muted border-b-[3px] border-foreground flex items-center justify-center">
        <div className="text-center px-4">
          <div className="w-12 h-12 mx-auto mb-2 border-2 border-foreground bg-background rounded-lg flex items-center justify-center text-xl">
            {"\u2728"}
          </div>
          <p className="font-pixel text-xs text-foreground/60">{client}</p>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-pixel text-primary">{category}</span>
          <span className="text-foreground/30">|</span>
          <span className="text-xs text-foreground/60">{client}</span>
        </div>
        <h3 className="font-semibold text-base text-foreground mb-2">{title}</h3>
        <p className="text-sm text-foreground/70 mb-4 leading-relaxed">{description}</p>
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 text-[10px] font-medium bg-muted border border-foreground rounded"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
