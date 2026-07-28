"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useStore } from "@/lib/store";
import { Send, Check } from "lucide-react";

interface Props {
  onPick: () => void;
}

export function ThrowBottle({ onPick }: Props) {
  const { identity } = useStore();
  const [text, setText] = useState("");
  const [thrown, setThrown] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleThrow = async () => {
    if (!text.trim() || !identity) return;
    setLoading(true);
    try {
      await fetch("/api/bottle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: text.trim(),
          senderName: identity.name,
        }),
      });
      setThrown(true);
      setText("");
      setTimeout(() => setThrown(false), 2000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-2xl p-6 border border-cyan-200 dark:border-cyan-800/30">
      <h3 className="font-semibold text-lg mb-1">扔一个漂流瓶</h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
        写下你想说的话，扔进大海，等待有缘人捡起
      </p>
      <div className="flex gap-2">
        <Input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="写一段话扔进大海..."
          maxLength={200}
          disabled={loading}
        />
        <Button onClick={handleThrow} disabled={!text.trim() || loading}>
          {thrown ? <Check className="w-4 h-4" /> : <Send className="w-4 h-4" />}
        </Button>
      </div>
      <div className="flex justify-between mt-2">
        <span className="text-xs text-slate-400">{text.length}/200</span>
        <button onClick={onPick} className="text-xs text-primary-600 hover:underline">
          捡一个漂流瓶 →
        </button>
      </div>
    </div>
  );
}
