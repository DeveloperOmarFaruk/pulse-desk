"use client";

import { AgentPerformanceCard } from "@/components/agent/dashboard/AgentPerformanceCard";
import { BigStat } from "@/components/agent/dashboard/BigStat";
import { IncomingChatAlert } from "@/components/agent/dashboard/IncomingChatAlert";
import { QueueHealthCard } from "@/components/agent/dashboard/QueueHealthCard";
import { TeamOnlineCard } from "@/components/agent/dashboard/TeamOnlineCard";

import { RecentConversations } from "@/components/customer/dashboard/RecentConversations";
import { MessageSquare, Clock, Mail, CheckCircle2 } from "lucide-react";

export default function AgentDashboard() {
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
          Agent Dashboard
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Manage customer support conversations in real time.
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <BigStat
          value="12"
          label="Active Chats"
          icon={MessageSquare}
          trend={{ dir: "up", text: "+12%" }}
          tone="bg-primary-soft text-primary"
        />

        <BigStat
          value="5"
          label="Waiting Customers"
          icon={Clock}
          trend={{ dir: "down", text: "-5%" }}
          tone="bg-destructive/15 text-destructive"
        />

        <BigStat
          value="8"
          label="Unread Messages"
          icon={Mail}
          trend={{ dir: "flat", text: "Stable" }}
          tone="bg-muted text-foreground/70"
        />

        <BigStat
          value="38"
          label="Resolved Today"
          icon={CheckCircle2}
          trend={{ dir: "up", text: "+24%" }}
          tone="bg-success/15 text-success"
        />
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* Recent Conversations */}
        <RecentConversations />

        {/* Right Sidebar */}
        <div className="space-y-6">
          <AgentPerformanceCard />

          <QueueHealthCard />

          <TeamOnlineCard />

          <IncomingChatAlert />
        </div>
      </div>
    </div>
  );
}
