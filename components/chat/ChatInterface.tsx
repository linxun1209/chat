"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { MessageBubble } from "./MessageBubble";
import { TopicPrompts } from "./TopicPrompts";
import { ReportModal } from "./ReportModal";
import {
  Send, X, AlertTriangle, SkipForward, MessageCircle,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { getSocket } from "@/lib/socket";
import { generateId } from "@/lib/utils";

export function ChatInterface() {
  const {
    matchedUser, messages, addMessage, clearMessages,
    identity, setView, setMatchedUser, setIsSearching,
    showReportModal, setShowReportModal,
  } = useStore();

  const [text, setText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [partnerTyping, setPartnerTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    const socket = getSocket();

    socket.on("new-message", (msg) => {
      addMessage({ ...msg, isMine: false });
    });

    socket.on("partner-typing", () => {
      setPartnerTyping(true);
      setTimeout(() => setPartnerTyping(false), 2000);
    });

    socket.on("partner-disconnected", () => {
      setMatchedUser(null);
    });

    socket.on("partner-left", () => {
      setMatchedUser(null);
      clearMessages();
      setIsSearching(false);
      setView("matching");
    });

    socket.on("user-reported", () => {
      setMatchedUser(null);
      clearMessages();
      setIsSearching(false);
      setView("matching");
    });

    return () => {
      socket.off("new-message");
      socket.off("partner-typing");
      socket.off("partner-disconnected");
      socket.off("partner-left");
      socket.off("user-reported");
    };
  }, []);

  const sendMessage = () => {
    if (!text.trim() || !identity) return;
    const msg = {
      id: generateId(),
      text: text.trim(),
      senderId: identity.id,
      senderName: identity.name,
      timestamp: Date.now(),
    };
    addMessage({ ...msg, isMine: true });
    const socket = getSocket();
    socket.emit("send-message", msg);
    setText("");
  };

  const handleTopicSelect = (topic: string) => {
    setText(topic);
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleSkip = () => {
    const socket = getSocket();
    socket.emit("find-new-match");
    clearMessages();
    setMatchedUser(null);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
    if (!isTyping) {
      setIsTyping(true);
      const socket = getSocket();
      socket.emit("typing", { typing: true });
      setTimeout(() => {
        setIsTyping(false);
        socket.emit("typing", { typing: false });
      }, 2000);
    }
  };

  if (!matchedUser) return null;

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] max-w-2xl mx-auto pt-20 pb-24 md:pb-4 px-4">
      <div className="flex items-center justify-between p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-t-2xl">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
            style={{ backgroundColor: matchedUser.avatarColor }}
          >
            {matchedUser.avatarLetter}
          </div>
          <div>
            <p className="font-medium text-sm">{matchedUser.name}</p>
            <p className="text-xs text-slate-400">在线</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowReportModal(true)}
            className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-red-500 transition-colors"
            title="举报"
          >
            <AlertTriangle className="w-4 h-4" />
          </button>
          <Button variant="ghost" size="sm" onClick={handleSkip}>
            <SkipForward className="w-4 h-4 mr-1" />
            下一个
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/50 dark:bg-slate-900/50 border-x border-slate-200 dark:border-slate-700">
        <div className="text-center py-4">
          <MessageCircle className="w-8 h-8 text-primary-400 mx-auto mb-2" />
          <p className="text-sm text-slate-500 dark:text-slate-400">
            你和 {matchedUser.name} 匹配成功！打个招呼吧 👋
          </p>
        </div>

        <TopicPrompts onSelect={handleTopicSelect} />

        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}

        {partnerTyping && (
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <div className="flex gap-1">
              <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" />
              <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }} />
              <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
            </div>
            <span>对方正在输入...</span>
          </div>
        )}

        <div className="text-center text-[10px] text-slate-400 mt-4">
          🔒 聊天内容仅在内存中，离开即消失
        </div>

        <div ref={messagesEndRef} />
      </div>

      <div className="flex items-center gap-2 p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-b-2xl">
        <input
          ref={inputRef}
          type="text"
          value={text}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder="输入消息..."
          className="flex-1 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 border-none outline-none focus:ring-2 focus:ring-primary-500 text-sm"
          maxLength={500}
        />
        <Button onClick={sendMessage} disabled={!text.trim()} size="sm">
          <Send className="w-4 h-4" />
        </Button>
      </div>

      <ReportModal
        open={showReportModal}
        onClose={() => setShowReportModal(false)}
        targetName={matchedUser.name}
      />
    </div>
  );
}
