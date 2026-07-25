"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function ChatHeader() {
  return (
    <div className="flex items-center justify-between border-b bg-background px-4 py-3 sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <div className="relative shrink-0">
          <Avatar className="h-10 w-10">
            <AvatarImage src="https://i.pravatar.cc/80?img=47" />
            <AvatarFallback>SW</AvatarFallback>
          </Avatar>

          <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-background bg-success" />
        </div>

        <div className="min-w-0">
          <div className="truncate font-bold">Sarah Wilson</div>

          <div className="flex items-center gap-1.5 text-xs font-semibold text-success">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            CONNECTED
          </div>
        </div>
      </div>

      <nav className="hidden gap-6 md:flex">
        {["Overview", "Analytics", "Reports"].map((t) => (
          <button
            key={t}
            className="text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            {t}
          </button>
        ))}
      </nav>
    </div>
  );
}
