"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { useStore } from "@/lib/store";
import { getSocket } from "@/lib/socket";
import { Users, SlidersHorizontal, Loader2 } from "lucide-react";

interface Props {
  onVipRequired: () => void;
}

export function MatchingScreen({ onVipRequired }: Props) {
  const {
    isSearching, setIsSearching, setView,
    identity, setMatchedUser, isVip,
    preferredGender, setPreferredGender,
    minAge, setMinAge, maxAge, setMaxAge,
  } = useStore();

  const [waitingCount, setWaitingCount] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  const startSearch = () => {
    if (!identity) return;

    if (!isVip && (preferredGender !== "all" || minAge !== 18 || maxAge !== 60)) {
      onVipRequired();
      return;
    }

    setIsSearching(true);
    const socket = getSocket();
    socket.emit("start-search", {
      identity: {
        id: identity.id,
        name: identity.name,
        avatarColor: identity.avatarColor,
        avatarLetter: identity.avatarLetter,
      },
      preferences: isVip ? {
        gender: preferredGender !== "all" ? preferredGender : undefined,
        minAge: minAge > 18 ? minAge : undefined,
        maxAge: maxAge < 60 ? maxAge : undefined,
      } : undefined,
    });
  };

  const cancelSearch = () => {
    setIsSearching(false);
    const socket = getSocket();
    socket.emit("cancel-search");
  };

  useEffect(() => {
    const socket = getSocket();
    socket.on("searching", (data) => setWaitingCount(data.waitingCount));
    socket.on("matched", (data) => {
      setMatchedUser(data.partner);
      setView("chat");
    });
    socket.on("search-cancelled", () => setIsSearching(false));
    return () => {
      socket.off("searching");
      socket.off("matched");
      socket.off("search-cancelled");
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4">
      {isSearching ? (
        <div className="text-center">
          <div className="relative w-24 h-24 mx-auto mb-8">
            <div className="absolute inset-0 rounded-full border-4 border-primary-200 dark:border-primary-900" />
            <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary-600 animate-spin" />
            <Loader2 className="absolute inset-0 m-auto w-10 h-10 text-primary-600 animate-pulse" />
          </div>
          <h3 className="text-xl font-semibold mb-2">正在寻找聊天伙伴...</h3>
          <p className="text-slate-500 dark:text-slate-400 mb-6">
            当前 {waitingCount} 人在等待匹配
          </p>
          <Button variant="outline" onClick={cancelSearch}>
            取消匹配
          </Button>
        </div>
      ) : (
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <Users className="w-10 h-10 text-primary-600" />
          </div>
          <h2 className="text-2xl font-bold mb-3">随机匿名聊天</h2>
          <p className="text-slate-500 dark:text-slate-400 mb-8 leading-relaxed">
            无需注册，系统将随机为你匹配一个在线陌生人
            <br />
            完全匿名，随时可以离开
          </p>
          <div className="flex flex-col gap-3 items-center">
            <Button size="lg" onClick={startSearch}>
              开始匹配
            </Button>
            <button
              onClick={() => setShowFilters(true)}
              className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-primary-600 transition-colors"
            >
              <SlidersHorizontal className="w-4 h-4" />
              匹配设置
            </button>
          </div>
        </div>
      )}

      <Modal open={showFilters} onClose={() => setShowFilters(false)} title="匹配设置">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">筛选性别</label>
            <div className="flex gap-2">
              {[
                { value: "all", label: "不限" },
                { value: "male", label: "男" },
                { value: "female", label: "女" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setPreferredGender(opt.value)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    preferredGender === opt.value
                      ? "bg-primary-600 text-white"
                      : "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">年龄范围</label>
            <div className="flex items-center gap-3">
              <input
                type="number"
                min={18}
                max={99}
                value={minAge}
                onChange={(e) => setMinAge(Number(e.target.value))}
                className="w-20 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-center"
              />
              <span className="text-slate-400">-</span>
              <input
                type="number"
                min={18}
                max={99}
                value={maxAge}
                onChange={(e) => setMaxAge(Number(e.target.value))}
                className="w-20 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-center"
              />
            </div>
          </div>
          {!isVip && (
            <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-3 text-sm text-amber-700 dark:text-amber-300">
              筛选功能仅限VIP用户使用
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
}
