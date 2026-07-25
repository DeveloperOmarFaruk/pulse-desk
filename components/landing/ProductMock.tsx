import {
  Phone,
  MoreVertical,
  Plus,
  Smile,
  Send,
  UserRound,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function ProductMock() {
  return (
    <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
      {/* Browser Header */}
      <div className="flex items-center gap-2 border-b bg-muted/60 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-muted-foreground/30" />
        <span className="h-3 w-3 rounded-full bg-muted-foreground/30" />

        <div className="mx-auto rounded-md bg-background px-4 py-1 text-xs text-muted-foreground">
          🔒 pulsedesk.io/chat/agent-dash
        </div>
      </div>

      {/* Product Layout */}
      <div className="grid grid-cols-1 md:grid-cols-[160px_1fr_220px]">
        {/* Sidebar */}
        <div className="hidden space-y-3 border-r bg-muted/30 p-4 md:block">
          <div className="h-4 rounded bg-muted" />
          <div className="h-8 rounded-lg bg-primary-soft" />
          <div className="h-4 rounded bg-muted" />
          <div className="h-4 rounded bg-muted" />
          <div className="h-4 rounded bg-muted" />
        </div>

        {/* Chat Area */}
        <div className="flex min-h-[380px] flex-col">
          {/* Chat Header */}
          <div className="flex items-center justify-between border-b p-4">
            <div className="flex items-center gap-3">
              <Avatar className="h-9 w-9 bg-primary text-primary-foreground">
                <AvatarFallback className="bg-primary text-primary-foreground text-xs font-bold">
                  AM
                </AvatarFallback>
              </Avatar>

              <div className="text-left">
                <div className="text-sm font-semibold">Alex Miller</div>

                <div className="text-xs text-muted-foreground">
                  Customer ID: #8821
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-muted-foreground">
              <Phone className="h-4 w-4" />
              <MoreVertical className="h-4 w-4" />
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 p-4 text-left">
            {/* Customer Message */}
            <div className="flex gap-2">
              <Avatar className="h-7 w-7">
                <AvatarFallback>
                  <UserRound className="h-4 w-4" />
                </AvatarFallback>
              </Avatar>

              <div className="max-w-sm rounded-2xl rounded-tl-sm bg-muted px-4 py-2.5 text-sm">
                Hi there! I&apos;m having trouble connecting my account to the
                API. Could you help me out?
                <div className="mt-1 text-[10px] text-muted-foreground">
                  10:42 AM
                </div>
              </div>
            </div>

            {/* Agent Message */}
            <div className="flex justify-end gap-2">
              <div className="max-w-sm rounded-2xl rounded-tr-sm bg-primary px-4 py-2.5 text-sm text-primary-foreground">
                Hello Alex! I&apos;d be happy to help. Let me pull up your
                account logs to see where the handshake is failing.
                <div className="mt-1 text-right text-[10px] text-primary-foreground/70">
                  10:43 AM
                </div>
              </div>

              <Avatar className="h-7 w-7">
                <AvatarImage src="https://i.pravatar.cc/40?img=5" />
                <AvatarFallback>SA</AvatarFallback>
              </Avatar>
            </div>

            {/* Typing Indicator */}
            <div className="flex items-center gap-2">
              <Avatar className="h-7 w-7">
                <AvatarImage src="https://i.pravatar.cc/40?img=5" />
              </Avatar>

              <div className="rounded-full border bg-background px-3 py-1 text-xs text-muted-foreground">
                Sarah is typing •••
              </div>
            </div>
          </div>

          {/* Message Input */}
          <div className="border-t p-3">
            <div className="flex items-center gap-2 rounded-xl border bg-background px-3 py-2">
              <Plus className="h-4 w-4 text-muted-foreground" />

              <input
                className="flex-1 bg-transparent text-sm outline-none"
                placeholder="Type a response..."
              />

              <Smile className="h-4 w-4 text-muted-foreground" />

              <button className="grid h-7 w-7 place-items-center rounded-lg bg-primary text-primary-foreground">
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Customer Details */}
        <div className="hidden border-l p-4 text-left md:block">
          <div className="text-xs font-bold tracking-wider text-muted-foreground">
            CUSTOMER DETAILS
          </div>

          <div className="mt-4 space-y-3 text-xs">
            {/* Email */}
            <div>
              <div className="text-muted-foreground">Email</div>

              <div className="mt-1 font-medium">alex.m@enterprise.com</div>
            </div>

            {/* Plan */}
            <div>
              <div className="text-muted-foreground">Plan</div>

              <div className="mt-1 inline-block rounded bg-primary-soft px-2 py-0.5 font-semibold text-primary">
                ENTERPRISE
              </div>
            </div>

            {/* Past Tickets */}
            <div>
              <div className="text-muted-foreground">Past Tickets</div>

              <div className="mt-1 space-y-1.5">
                <div className="h-2 rounded bg-muted" />
                <div className="h-2 w-4/5 rounded bg-muted" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
