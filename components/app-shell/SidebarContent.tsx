"use client";

import { usePathname, useRouter } from "next/navigation";
import { Plus, UserCircle, LifeBuoy, LogOut } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { CUSTOMER_NAV, AGENT_NAV } from "./navigation";
import { Logo } from "../logo/Logo";
import { clearSession, getSession, Role } from "@/hooks/auth";

type SidebarContentProps = {
  role: Role;
  onNavigate?: () => void;
};

export function SidebarContent({ role, onNavigate }: SidebarContentProps) {
  const pathname = usePathname();
  const router = useRouter();

  const items = role === "agent" ? AGENT_NAV : CUSTOMER_NAV;
  const session = getSession();

  const handleLogout = () => {
    clearSession();
    router.push("/auth/login");
  };

  return (
    <div className="flex h-full flex-col bg-sidebar">
      <div className="px-6 pt-6 pb-4">
        <Logo subtitle="Support Operations" />
      </div>

      {role === "agent" && (
        <div className="px-4 pb-3">
          <Button
            className="w-full gap-2 rounded-xl bg-primary py-6 text-base font-semibold shadow-sm hover:bg-primary/90"
            onClick={() => {
              onNavigate?.();
              router.push("/agent-chat");
            }}
          >
            <Plus className="h-5 w-5" />
            New Ticket
          </Button>
        </div>
      )}

      <nav className="flex-1 space-y-1 px-3">
        {items.map((item) => {
          const active =
            pathname === item.to ||
            (item.to !== "/" &&
              pathname.startsWith(`${item.to}/`) &&
              !items.some(
                (navItem) =>
                  navItem.to !== item.to && pathname.startsWith(navItem.to),
              ));

          const Icon = item.icon;

          return (
            <a
              key={item.to}
              href={item.to}
              onClick={onNavigate}
              className={cn(
                "relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
              )}
            >
              {active && (
                <span className="absolute right-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-l bg-primary" />
              )}

              <Icon className="h-5 w-5" />

              {item.label}
            </a>
          );
        })}
      </nav>

      {role === "customer" && (
        <div className="px-4 pb-4">
          <Button
            className="w-full gap-2 rounded-xl bg-primary py-6 text-base font-semibold shadow-sm hover:bg-primary/90"
            onClick={() => {
              onNavigate?.();
              router.push("/chat");
            }}
          >
            <Plus className="h-5 w-5" />
            New Ticket
          </Button>
        </div>
      )}

      <div className="border-t border-sidebar-border px-3 py-3 space-y-1">
        <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-sidebar-foreground/70 hover:bg-sidebar-accent/60">
          <UserCircle className="h-5 w-5" />
          Profile
        </button>

        <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-sidebar-foreground/70 hover:bg-sidebar-accent/60">
          <LifeBuoy className="h-5 w-5" />
          Support
        </button>

        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-destructive/80 hover:bg-destructive/10"
        >
          <LogOut className="h-5 w-5" />
          Log out
        </button>

        {session && (
          <div className="px-3 pt-2 text-xs text-muted-foreground truncate">
            {session.email}
          </div>
        )}
      </div>
    </div>
  );
}
