
import { Activity, ArrowUpRight } from "lucide-react";

interface StatCardProps {
  title: string;
  value: number | string;
}

const StatCard = ({ title, value }: StatCardProps) => {
  return (
    <div
      className="
        dg-card group relative overflow-hidden
        min-w-0
        transition-all duration-300
        hover:border-primary/40
        hover:shadow-brand
      "
    >
      {/* Decorative background glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-12 -top-12
          size-32 rounded-full
          bg-primary/5 blur-3xl
          group-hover:bg-primary/10
          transition-colors duration-300
        "
      />

      {/* Card icon */}

      <div className="relative flex items-center justify-between">
        <div
          className="
            flex size-10 items-center justify-center
            rounded-xl
            bg-primary/10
            border border-primary/10
            text-primary
          "
        >
          <Activity size={20} strokeWidth={1.8} />
        </div>

        <ArrowUpRight
          size={18}
          className="
            text-muted
            group-hover:text-primary
            transition-colors
          "
        />
      </div>

      {/* Statistics */}

      <div className="relative mt-5">
        <h3 className="text-sm font-medium text-muted">
          {title}
        </h3>

        <p
          className="
            mt-2 font-display
            text-3xl md:text-4xl
            font-bold tracking-tight
            tabular-nums text-heading
            break-words
          "
        >
          {value}
        </p>
      </div>

      {/* Brand accent */}

      <div
        aria-hidden="true"
        className="mt-5 flex items-center gap-1"
      >
        <span className="h-0.75 w-6 rounded-full bg-primary" />
        <span className="h-0.75 w-3 rounded-full bg-border" />
        <span className="h-0.75 w-1.5 rounded-full bg-border" />
      </div>
    </div>
  );
};

export default StatCard;
