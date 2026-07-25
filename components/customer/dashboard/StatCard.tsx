"use client";

import type { ComponentType, ReactNode } from "react";

type StatCardProps = {
  label: string;
  value: string;
  meta: ReactNode;
  icon: ComponentType<{ className?: string }>;
  tone: string;
};

export function StatCard({
  label,
  value,
  meta,
  icon: Icon,
  tone,
}: StatCardProps) {
  return (
    <div className="rounded-2xl border bg-card p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div className="text-sm font-semibold text-foreground/80">{label}</div>

        <div className={`grid h-8 w-8 place-items-center rounded-lg ${tone}`}>
          <Icon className="h-4 w-4" />
        </div>
      </div>

      <div className="mt-3 flex items-baseline gap-2">
        <div className="text-3xl font-black">{value}</div>
        <div className="text-xs text-muted-foreground">{meta}</div>
      </div>
    </div>
  );
}
