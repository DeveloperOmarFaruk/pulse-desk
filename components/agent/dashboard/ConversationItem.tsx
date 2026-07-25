import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

interface ConversationItemProps {
  name: string;
  msg: string;
  time: string;
  online: boolean;
  badge?: string;
  img: string;
}

export function ConversationItem({
  name,
  msg,
  time,
  online,
  badge,
  img,
}: ConversationItemProps) {
  return (
    <Link
      href="/agent-chat"
      className="flex items-center gap-4 px-5 py-4 hover:bg-muted/40"
    >
      <div className="relative shrink-0">
        <Avatar className="h-11 w-11">
          <AvatarImage src={img} />
          <AvatarFallback>{name[0]}</AvatarFallback>
        </Avatar>

        <span
          className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-card ${
            online ? "bg-success" : "bg-muted-foreground/50"
          }`}
        />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <div className="truncate font-semibold">{name}</div>

          <div className="shrink-0 text-xs text-muted-foreground">{time}</div>
        </div>

        <div className="truncate text-sm text-muted-foreground">{msg}</div>

        <div className="mt-1 flex items-center gap-2 text-xs">
          <Badge
            variant="outline"
            className={`rounded-md ${
              online
                ? "border-success/40 text-success"
                : "text-muted-foreground"
            }`}
          >
            {online ? "Online" : "Offline"}
          </Badge>

          {badge && <span className="font-semibold text-primary">{badge}</span>}
        </div>
      </div>
    </Link>
  );
}
