"use client";

import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const conversations = [
  {
    name: "Sarah Wilson",
    msg: `"Your issue has been resolved."`,
    time: "2 min ago",
    online: true,
    attach: "1 attachment",
    unread: 2,
    img: "https://i.pravatar.cc/80?img=47",
  },
  {
    name: "David Lee",
    msg: `"I'll check that for you."`,
    time: "1 hour ago",
    online: false,
    img: "https://i.pravatar.cc/80?img=13",
  },
];

export function RecentConversations() {
  return (
    <div className="rounded-2xl border bg-card shadow-sm">
      <div className="flex items-center justify-between border-b px-5 py-4">
        <h3 className="text-lg font-bold">Recent Conversations</h3>

        <Link
          href="/chat"
          className="text-sm font-medium text-primary hover:underline"
        >
          View All
        </Link>
      </div>

      <div className="divide-y">
        {conversations.map((c) => (
          <div key={c.name} className="flex items-center gap-4 px-5 py-4">
            <div className="relative shrink-0">
              <Avatar className="h-11 w-11">
                <AvatarImage src={c.img} />
                <AvatarFallback>{c.name[0]}</AvatarFallback>
              </Avatar>

              <span
                className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-card ${
                  c.online ? "bg-success" : "bg-muted-foreground/50"
                }`}
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <div className="truncate font-semibold">{c.name}</div>

                <div className="shrink-0 text-xs text-muted-foreground">
                  {c.time}
                </div>
              </div>

              <div className="truncate text-sm text-muted-foreground">
                {c.msg}
              </div>

              <div className="mt-1 flex items-center gap-2 text-xs">
                <Badge
                  variant="outline"
                  className={`rounded-md ${
                    c.online
                      ? "border-success/40 text-success"
                      : "text-muted-foreground"
                  }`}
                >
                  {c.online ? "ONLINE" : "OFFLINE"}
                </Badge>

                {c.attach && (
                  <span className="text-muted-foreground">📎 {c.attach}</span>
                )}
              </div>
            </div>

            {c.unread && (
              <div className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                {c.unread}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
