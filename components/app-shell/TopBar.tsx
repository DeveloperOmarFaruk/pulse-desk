"use client";

import { Bell, Grid3x3, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { cn } from "@/lib/utils";

type TopBarProps = {
  showSearch?: boolean;
  searchPlaceholder?: string;
};

export function TopBar({
  showSearch = true,
  searchPlaceholder = "Search conversations...",
}: TopBarProps) {
  const tabs = ["Overview", "Analytics", "Reports"];

  return (
    <div className="flex items-center gap-3 border-b border-border bg-background px-4 py-3 sm:px-6">
      {showSearch && (
        <div className="relative min-w-0 flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            placeholder={searchPlaceholder}
            className="h-10 rounded-xl border-border bg-card pl-9"
          />
        </div>
      )}

      <nav className="hidden items-center gap-6 md:flex ml-2">
        {tabs.map((tab, index) => (
          <button
            key={tab}
            className={cn(
              "relative pb-1 text-sm font-medium transition-colors",
              index === 0
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {tab}

            {index === 0 && (
              <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 rounded bg-primary" />
            )}
          </button>
        ))}
      </nav>

      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        <div className="hidden items-center gap-1.5 rounded-full bg-success/15 px-3 py-1 text-xs font-semibold text-success sm:flex">
          <span className="h-2 w-2 rounded-full bg-success" />
          Online
        </div>

        <Button variant="ghost" size="icon" className="rounded-full">
          <Bell className="h-5 w-5" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="hidden rounded-full sm:inline-flex"
        >
          <Grid3x3 className="h-5 w-5" />
        </Button>

        <Avatar className="h-9 w-9 ring-2 ring-background">
          <AvatarImage src="https://i.pravatar.cc/80?img=15" />
          <AvatarFallback>U</AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
}
