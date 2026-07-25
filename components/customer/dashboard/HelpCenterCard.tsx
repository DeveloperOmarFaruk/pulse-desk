"use client";

import { Button } from "@/components/ui/button";

export function HelpCenterCard() {
  return (
    <div className="rounded-2xl bg-primary p-5 text-primary-foreground shadow-sm">
      <h3 className="text-lg font-bold">Fast Resolution?</h3>

      <p className="mt-2 text-sm text-primary-foreground/85">
        Visit our documentation for quick answers to common technical queries.
      </p>

      <Button
        variant="secondary"
        className="mt-4 rounded-lg bg-background text-foreground hover:bg-background/90"
      >
        Browse Help Center
      </Button>
    </div>
  );
}
