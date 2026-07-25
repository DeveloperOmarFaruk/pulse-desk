import type { ComponentType } from "react";
import { ArrowUp, ArrowDown, Minus } from "lucide-react";

type TrendDirection = "up" | "down" | "flat";

interface BigStatProps {
  value: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
  trend: {
    dir: TrendDirection;
    text: string;
  };
  tone: string;
}

export function BigStat({
  value,
  label,
  icon: Icon,
  trend,
  tone,
}: BigStatProps) {
  const TrendIcon =
    trend.dir === "up" ? ArrowUp : trend.dir === "down" ? ArrowDown : Minus;

  const trendColor =
    trend.dir === "up"
      ? "text-success"
      : trend.dir === "down"
        ? "text-destructive"
        : "text-muted-foreground";

  return (
    <div className="rounded-2xl border bg-card p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div className={`grid h-10 w-10 place-items-center rounded-xl ${tone}`}>
          <Icon className="h-5 w-5" />
        </div>

        <div
          className={`flex items-center gap-1 text-xs font-semibold ${trendColor}`}
        >
          <span>{trend.text}</span>
          <TrendIcon className="h-3 w-3" />
        </div>
      </div>

      <div className="mt-6 text-4xl font-black">{value}</div>

      <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </div>
    </div>
  );
}
