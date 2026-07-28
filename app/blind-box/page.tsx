"use client";

import { useEffect } from "react";
import { Navbar } from "@/components/shared/Navbar";
import { BlindBoxScreen } from "@/components/blind-box/BlindBoxScreen";
import { getSocket } from "@/lib/socket";

export default function BlindBoxPage() {
  useEffect(() => {
    getSocket();
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <Navbar />
      <div className="max-w-lg mx-auto px-4 pt-24 pb-24 md:pb-4">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold mb-2">盲盒交友</h1>
          <p className="text-slate-500 dark:text-slate-400">
            像拆盲盒一样，遇见未知的惊喜
          </p>
        </div>
        <BlindBoxScreen />
      </div>
    </div>
  );
}
