"use client";

import { useEffect, useRef } from "react";
import type { Msg } from "./types";
import { TypingIndicator } from "./TypingIndicator";

type ChatMessageListProps = {
  msgs: Msg[];
};

export function ChatMessageList({ msgs }: ChatMessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [msgs]);

  return (
    <div className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-8">
      <div className="mx-auto max-w-3xl space-y-6">
        {/* Date Divider */}
        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-border" />

          <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
            Today
          </span>

          <div className="h-px flex-1 bg-border" />
        </div>

        {/* Messages */}
        {msgs.map((m, i) => (
          <div
            key={i}
            className={`flex ${
              m.from === "me" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[85%] sm:max-w-md ${
                m.from === "me" ? "text-right" : ""
              }`}
            >
              <div
                className={`rounded-2xl px-4 py-2.5 text-sm ${
                  m.from === "me"
                    ? "rounded-br-sm bg-primary text-primary-foreground"
                    : "rounded-bl-sm border bg-card"
                }`}
              >
                {m.text}
              </div>

              <div className="mt-1 text-[11px] text-muted-foreground">
                {m.time}

                {m.status && (
                  <>
                    {" • "}

                    <span className={m.status === "Read" ? "text-primary" : ""}>
                      {m.status}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}

        {/* Typing Indicator */}
        <TypingIndicator />

        <div ref={bottomRef} />
      </div>
    </div>
  );
}
