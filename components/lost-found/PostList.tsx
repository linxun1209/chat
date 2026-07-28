"use client";

import { useEffect, useState } from "react";
import { PostCard } from "./PostCard";
import { RefreshCw, Inbox } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Post {
  id: string;
  title: string;
  content: string;
  authorName: string;
  contactInfo: string;
  timestamp: number;
}

export function PostList() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/lost-found");
      const data = await res.json();
      setPosts(data.posts || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">
          寻人帖 ({posts.length})
        </h3>
        <Button variant="ghost" size="sm" onClick={fetchPosts} disabled={loading}>
          <RefreshCw className={`w-4 h-4 mr-1 ${loading ? "animate-spin" : ""}`} />
          刷新
        </Button>
      </div>
      {posts.length === 0 ? (
        <div className="text-center py-12 text-slate-400">
          <Inbox className="w-12 h-12 mx-auto mb-3" />
          <p>暂无寻人帖</p>
          <p className="text-sm">发布一个试试？</p>
        </div>
      ) : (
        posts.map((post) => <PostCard key={post.id} post={post} />)
      )}
    </div>
  );
}
