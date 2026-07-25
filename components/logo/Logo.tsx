"use client";

import { Activity } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({
  size = "md",
  variant = "row",
  subtitle,
  className,
}: {
  size?: "sm" | "md" | "lg";
  variant?: "row" | "mark" | "stacked";
  subtitle?: string;
  className?: string;
}) {
  const box =
    size === "lg" ? "h-12 w-12" : size === "sm" ? "h-7 w-7" : "h-9 w-9";
  const icon =
    size === "lg" ? "h-6 w-6" : size === "sm" ? "h-4 w-4" : "h-5 w-5";
  const text =
    size === "lg" ? "text-3xl" : size === "sm" ? "text-base" : "text-xl";

  if (variant === "mark") {
    return (
      <div
        className={cn(
          "grid place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm",
          box,
          className,
        )}
      >
        <Activity className={icon} strokeWidth={2.5} />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex items-center gap-2",
        variant === "stacked" && "flex-col gap-3",
        className,
      )}
    >
      <div
        className={cn(
          "grid shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm",
          box,
        )}
      >
        <Activity className={icon} strokeWidth={2.5} />
      </div>
      <div className="min-w-0">
        <div className={cn("font-extrabold tracking-tight text-primary", text)}>
          PulseDesk
        </div>
        {subtitle ? (
          <div className="text-xs text-muted-foreground">{subtitle}</div>
        ) : null}
      </div>
    </div>
  );
}
