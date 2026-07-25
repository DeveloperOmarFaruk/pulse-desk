"use client";

export function TypingIndicator() {
  return (
    <div className="flex justify-start">
      <div className="flex items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-xs text-muted-foreground">
        Sarah is typing
        <span className="inline-flex gap-0.5">
          <span className="h-1 w-1 animate-bounce rounded-full bg-muted-foreground" />
          <span className="h-1 w-1 animate-bounce rounded-full bg-muted-foreground [animation-delay:0.15s]" />
          <span className="h-1 w-1 animate-bounce rounded-full bg-muted-foreground [animation-delay:0.3s]" />
        </span>
      </div>
    </div>
  );
}
