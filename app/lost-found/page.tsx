"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/shared/Navbar";
import { PostForm } from "@/components/lost-found/PostForm";
import { PostList } from "@/components/lost-found/PostList";
import { getSocket } from "@/lib/socket";

export default function LostFoundPage() {
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    getSocket();
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 pt-24 pb-24 md:pb-4">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold mb-2">寻人区</h1>
          <p className="text-slate-500 dark:text-slate-400">
            和聊得来的人走散了？发帖寻找那个TA
            <br />
            <span className="text-xs">帖子将在72小时后自动消失</span>
          </p>
        </div>
        <div className="space-y-8">
          <PostForm onPosted={() => setRefreshKey((k) => k + 1)} />
          <PostList key={refreshKey} />
        </div>
      </div>
    </div>
  );
}
