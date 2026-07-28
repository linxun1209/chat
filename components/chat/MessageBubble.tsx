"use client";

import { cn } from "@/lib/utils";
import type { Message } from "@/lib/store";

interface Props {
  message: Message;
}

export function MessageBubble({ message }: Props) {
  return (
    <div
      className={cn(
        "flex gap-2.5 max-w-[85%]",
        message.isMine ? "ml-auto flex-row-reverse" : ""
      )}
    >
      <div
        className={cn(
          "px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm",
          message.isMine
            ? "bg-primary-600 text-white rounded-br-md"
            : "bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-100 rounded-bl-md"
        )}
      >
        <p>{message.text}</p>
        <p
          className={cn(
            "text-[10px] mt-1",
            message.isMine
              ? "text-primary-200"
              : "text-slate-400 dark:text-slate-500"
          )}
        >
          {new Date(message.timestamp).toLocaleTimeString("zh-CN", {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
      </div>
    </div>
  );
}
