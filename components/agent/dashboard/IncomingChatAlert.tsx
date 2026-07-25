import { Info } from "lucide-react";

export function IncomingChatAlert() {
  return (
    <div className="flex items-start gap-3 rounded-2xl bg-foreground p-4 text-background shadow-sm">
      <Info className="mt-0.5 h-4 w-4 shrink-0" />

      <div className="min-w-0">
        <div className="text-sm font-semibold">New Incoming Chat</div>

        <div className="truncate text-xs text-background/70">
          Lisa K. is requesting assistance…
        </div>
      </div>
    </div>
  );
}
