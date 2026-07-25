import type { ReactNode } from "react";
import { AppShell } from "@/components/app-shell/AppShell";

export default function AgentLayout({ children }: { children: ReactNode }) {
  return <AppShell role="agent">{children}</AppShell>;
}
