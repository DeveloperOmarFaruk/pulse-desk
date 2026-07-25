import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

const convos = [
  {
    name: "Omar Faruk",
    msg: `"I need help with my order."`,
    time: "2 min ago",
    online: true,
    badge: "2 unread messages",
    img: "https://i.pravatar.cc/80?img=12",
  },
  {
    name: "Rahim Ahmed",
    msg: `"Payment is not working."`,
    time: "5 min ago",
    online: true,
    badge: "1 unread message",
    img: "https://i.pravatar.cc/80?img=33",
  },
  {
    name: "Karim Hasan",
    msg: `"Can't login to my account."`,
    time: "10 min ago",
    online: false,
    img: "https://i.pravatar.cc/80?img=52",
  },
];

export function RecentConversations() {
  return (
    <div className="rounded-2xl border bg-card shadow-sm">
      <div className="flex items-center justify-between border-b px-5 py-4">
        <h3 className="text-lg font-bold">Recent Customer Conversations</h3>

        <Link
          href="/agent-chat"
          className="text-sm font-medium text-primary hover:underline"
        >
          View All
        </Link>
      </div>

      <div className="divide-y">
        {convos.map((c) => (
          <Link
            href="/agent-chat"
            key={c.name}
            className="flex items-center gap-4 px-5 py-4 hover:bg-muted/40"
          >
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
                  {c.online ? "Online" : "Offline"}
                </Badge>

                {c.badge && (
                  <span className="font-semibold text-primary">{c.badge}</span>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
