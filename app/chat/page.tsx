"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/shared/Navbar";
import { MatchingScreen } from "@/components/chat/MatchingScreen";
import { ChatInterface } from "@/components/chat/ChatInterface";
import { VipModal } from "@/components/shared/VipModal";
import { useStore } from "@/lib/store";
import { generateIdentity } from "@/lib/identities";
import { getSocket } from "@/lib/socket";
import { Loader2 } from "lucide-react";

export default function ChatPage() {
  const { identity, setIdentity, view, setView } = useStore();
  const [showVip, setShowVip] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!identity) {
      setIdentity(generateIdentity());
    }
    getSocket();
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <Navbar />

      {identity && (
        <div className="fixed top-20 right-4 z-30 flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-slate-800 rounded-full shadow-sm border border-slate-200 dark:border-slate-700 text-xs">
          <div
            className="w-5 h-5 rounded-full flex items-center justify-center text-white font-bold text-[10px]"
            style={{ backgroundColor: identity.avatarColor }}
          >
            {identity.avatarLetter}
          </div>
          <span className="text-slate-600 dark:text-slate-300">{identity.name}</span>
        </div>
      )}

      {view === "matching" && <MatchingScreen onVipRequired={() => setShowVip(true)} />}
      {view === "chat" && <ChatInterface />}
      {view === "landing" && (
        <div className="pt-20">
          <MatchingScreen onVipRequired={() => setShowVip(true)} />
        </div>
      )}

      <VipModal open={showVip} onClose={() => setShowVip(false)} />
    </div>
  );
}
