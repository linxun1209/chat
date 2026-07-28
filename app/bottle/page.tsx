"use client";

import { useEffect } from "react";
import { Navbar } from "@/components/shared/Navbar";
import { BottleSea } from "@/components/bottle/BottleSea";
import { getSocket } from "@/lib/socket";

export default function BottlePage() {
  useEffect(() => {
    getSocket();
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <Navbar />
      <div className="max-w-lg mx-auto px-4 pt-24 pb-24 md:pb-4">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold mb-2">漂流瓶</h1>
          <p className="text-slate-500 dark:text-slate-400">
            写下心事扔进大海，或捡起陌生人的故事
          </p>
        </div>
        <BottleSea />
      </div>
    </div>
  );
}
