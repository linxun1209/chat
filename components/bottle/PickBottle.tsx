"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FlaskRound, RefreshCw } from "lucide-react";

interface BottleData {
  id: string;
  text: string;
  senderName: string;
  timestamp: number;
}

export function PickBottle() {
  const [bottle, setBottle] = useState<BottleData | null>(null);
  const [loading, setLoading] = useState(false);
  const [picked, setPicked] = useState(false);

  const pickBottle = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/bottle");
      const data = await res.json();
      setBottle(data.bottle);
      setPicked(true);
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (ts: number) => {
    const diff = Date.now() - ts;
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return "刚刚";
    if (mins < 60) return `${mins}分钟前`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}小时前`;
    return `${Math.floor(hours / 24)}天前`;
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="text-center mb-4">
          <FlaskRound className="w-12 h-12 text-cyan-500 mx-auto mb-2" />
          <h3 className="font-semibold text-lg">捡到一个漂流瓶</h3>
          <p className="text-sm text-slate-400">来自陌生人的匿名消息</p>
        </div>

        {picked && bottle ? (
          <div className="space-y-3">
            <div className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-4">
              <p className="text-sm leading-relaxed">{bottle.text}</p>
            </div>
            <div className="flex justify-between text-xs text-slate-400">
              <span>—— {bottle.senderName}</span>
              <span>{formatTime(bottle.timestamp)}</span>
            </div>
            <Button
              variant="outline"
              className="w-full"
              onClick={pickBottle}
              disabled={loading}
            >
              <RefreshCw className="w-4 h-4 mr-1" />
              再捡一个
            </Button>
          </div>
        ) : (
          <Button
            className="w-full"
            onClick={pickBottle}
            disabled={loading}
          >
            {loading ? "正在打捞..." : "捞一个漂流瓶"}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
