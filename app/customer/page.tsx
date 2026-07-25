"use client";

import Link from "next/link";
import { MessageSquare, Flag, CheckCircle2, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/customer/dashboard/StatCard";
import { RecentConversations } from "@/components/customer/dashboard/RecentConversations";
import { HelpCenterCard } from "@/components/customer/dashboard/HelpCenterCard";
import { AccountStatus } from "@/components/customer/dashboard/AccountStatus";

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 sm:flex sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
            Welcome back, Omar
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Manage your support conversations from here.
          </p>
        </div>

        <Link href="/chat">
          <Button className="shrink-0 gap-2 rounded-xl shadow-sm">
            <MessageSquare className="h-4 w-4" />
            Start New Chat
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          label="Active Conversations"
          value="2"
          meta={
            <span className="inline-flex items-center gap-0.5 font-semibold text-success">
              <ArrowUp className="h-3 w-3" />
              12%
            </span>
          }
          icon={MessageSquare}
          tone="bg-primary-soft text-primary"
        />

        <StatCard
          label="Unread Messages"
          value="3"
          meta="Pending"
          icon={Flag}
          tone="bg-destructive/15 text-destructive"
        />

        <StatCard
          label="Resolved Conversations"
          value="8"
          meta="This month"
          icon={CheckCircle2}
          tone="bg-success/15 text-success"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <RecentConversations />

        <div className="space-y-6">
          <HelpCenterCard />

          <AccountStatus />
        </div>
      </div>
    </div>
  );
}
