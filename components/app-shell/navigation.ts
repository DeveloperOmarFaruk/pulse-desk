import { LayoutGrid, MessageSquare, Users, Settings } from "lucide-react";

import type { NavItem } from "./types";

export const CUSTOMER_NAV: NavItem[] = [
  {
    label: "Dashboard",
    to: "/dashboard",
    icon: LayoutGrid,
  },
  {
    label: "Chat",
    to: "/chat",
    icon: MessageSquare,
  },
  {
    label: "Customers",
    to: "/customers",
    icon: Users,
  },
  {
    label: "Settings",
    to: "/settings",
    icon: Settings,
  },
];

export const AGENT_NAV: NavItem[] = [
  {
    label: "Dashboard",
    to: "/agent",
    icon: LayoutGrid,
  },
  {
    label: "Chat",
    to: "/agent-chat",
    icon: MessageSquare,
  },
  {
    label: "Messages",
    to: "/messages",
    icon: Users,
  },
  {
    label: "Settings",
    to: "/settings",
    icon: Settings,
  },
];
