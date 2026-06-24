interface ExpertCardProps {
  name: string;
  role: string;
  experience: string;
  rate: string;
  skills: string[];
  available: boolean;
}

export default function ExpertCard({
  name,
  role,
  experience,
  rate,
  skills,
  available,
}: ExpertCardProps) {
  return (
    <div className="bg-card brutal-border brutal-border-hover rounded-xl p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg border-2 border-foreground bg-muted flex items-center justify-center text-lg">
            {"\u263A"}
          </div>
          <div>
            <h3 className="font-semibold text-sm text-foreground">{name}</h3>
            <p className="text-xs text-foreground/60">{role}</p>
          </div>
        </div>
        <span
          className={`px-2 py-1 text-xs font-pixel rounded border ${
            available
              ? "bg-secondary text-secondary-foreground border-foreground"
              : "bg-muted text-muted-foreground border-foreground/50"
          }`}
        >
          {available ? "AVAILABLE" : "BOOKED"}
        </span>
      </div>

      <div className="flex gap-3 mb-4 text-xs text-foreground/70">
        <span>{experience}</span>
        <span className="text-foreground/30">|</span>
        <span className="font-semibold text-foreground">{rate}</span>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {skills.map((skill) => (
          <span
            key={skill}
            className="px-2 py-1 text-[10px] font-medium bg-muted border border-foreground rounded"
          >
            {skill}
          </span>
        ))}
      </div>

      <button
        disabled={!available}
        className={`w-full py-2 text-xs font-semibold rounded brutal-border-sm text-center transition-all ${
          available
            ? "bg-primary text-primary-foreground hover:shadow-[6px_6px_0px_#1a1a1a] hover:translate-x-[-2px] hover:translate-y-[-2px]"
            : "bg-muted text-muted-foreground cursor-not-allowed opacity-60"
        }`}
      >
        {available ? "Hire Sekarang" : "Tidak Tersedia"}
      </button>
    </div>
  );
}
