import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function AgentPerformanceCard() {
  return (
    <div className="rounded-2xl border bg-card p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <Avatar className="h-12 w-12">
          <AvatarImage src="https://i.pravatar.cc/80?img=47" />
          <AvatarFallback>SW</AvatarFallback>
        </Avatar>

        <div>
          <div className="font-bold">Sarah Wilson</div>
          <div className="text-xs text-muted-foreground">
            Senior Support Agent
          </div>
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Satisfaction Score</span>

          <span className="font-bold text-primary">4.9/5.0</span>
        </div>

        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
          <div className="h-full w-[98%] rounded-full bg-primary" />
        </div>

        <div className="mt-3 flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Avg Response Time</span>

          <span className="font-bold">1m 24s</span>
        </div>
      </div>
    </div>
  );
}
