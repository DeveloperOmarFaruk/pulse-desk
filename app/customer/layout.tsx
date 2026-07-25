import type { ReactNode } from "react";
import { AppShell } from "@/components/app-shell/AppShell";

export default function CustomerLayout({ children }: { children: ReactNode }) {
  return <AppShell role="customer">{children}</AppShell>;
}
