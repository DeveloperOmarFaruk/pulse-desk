"use client";

import { Paperclip, Send, Smile } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type ChatComposerProps = {
  text: string;
  onTextChange: (value: string) => void;
  onSend: (e: React.FormEvent) => void;
};

export function ChatComposer({
  text,
  onTextChange,
  onSend,
}: ChatComposerProps) {
  return (
    <form
      onSubmit={onSend}
      className="border-t bg-background px-4 py-4 sm:px-8"
    >
      <div className="mx-auto flex max-w-3xl items-center gap-2 rounded-2xl border bg-card px-3 py-2 shadow-sm">
        <Button type="button" variant="ghost" size="icon" className="shrink-0">
          <Smile className="h-5 w-5 text-muted-foreground" />
        </Button>

        <Input
          value={text}
          onChange={(e) => onTextChange(e.target.value)}
          placeholder="Type your message..."
          className="h-10 border-0 bg-transparent shadow-none focus-visible:ring-0"
        />

        <Button type="button" variant="ghost" size="icon" className="shrink-0">
          <Paperclip className="h-5 w-5 text-muted-foreground" />
        </Button>

        <Button
          type="submit"
          size="icon"
          className="shrink-0 rounded-xl bg-primary"
        >
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </form>
  );
}
