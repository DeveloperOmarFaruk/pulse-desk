"use client";

import { ChatComposer } from "@/components/customer/chat/ChatComposer";
import { ChatHeader } from "@/components/customer/chat/ChatHeader";
import { ChatMessageList } from "@/components/customer/chat/ChatMessageList";
import { Msg } from "@/components/customer/chat/types";
import { useState } from "react";

const INITIAL: Msg[] = [
  {
    from: "them",
    text: "Hi, I need help with my account.",
    time: "10:00 AM",
    status: "Sent",
  },
  {
    from: "me",
    text: "Hello! I'd be happy to help you.",
    time: "10:01 AM",
  },
  {
    from: "them",
    text: "I can't access my dashboard.",
    time: "10:02 AM",
    status: "Delivered",
  },
  {
    from: "me",
    text: "Let me check that for you.",
    time: "10:03 AM",
  },
  {
    from: "them",
    text: "Thank you.",
    time: "10:04 AM",
    status: "Read",
  },
];

export default function CustomerChat() {
  const [msgs, setMsgs] = useState<Msg[]>(INITIAL);
  const [text, setText] = useState("");

  const send = (e: React.FormEvent) => {
    e.preventDefault();

    if (!text.trim()) {
      return;
    }

    setMsgs((currentMessages) => [
      ...currentMessages,
      {
        from: "me",
        text,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);

    setText("");
  };

  return (
    <div className="flex h-[calc(100vh-56px)] flex-col lg:h-screen">
      {/* Header */}
      <ChatHeader />

      {/* Thread */}
      <ChatMessageList msgs={msgs} />

      {/* Composer */}
      <ChatComposer text={text} onTextChange={setText} onSend={send} />
    </div>
  );
}
