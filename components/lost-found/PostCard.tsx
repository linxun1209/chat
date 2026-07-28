"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, MessageCircle } from "lucide-react";

interface Post {
  id: string;
  title: string;
  content: string;
  authorName: string;
  contactInfo: string;
  timestamp: number;
}

interface Props {
  post: Post;
}

export function PostCard({ post }: Props) {
  const formatTime = (ts: number) => {
    const diff = Date.now() - ts;
    const hours = Math.floor(diff / 3600000);
    if (hours < 1) return "不到1小时前";
    if (hours < 24) return `${hours}小时前`;
    return `${Math.floor(hours / 24)}天前`;
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-base">{post.title}</h3>
          <Badge variant="accent" className="shrink-0 ml-2">
            <Clock className="w-3 h-3 mr-1" />
            {formatTime(post.timestamp)}
          </Badge>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-300 mb-3 leading-relaxed">
          {post.content}
        </p>
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>—— {post.authorName}</span>
          <span className="flex items-center gap-1">
            <MessageCircle className="w-3 h-3" />
            联系方式: {post.contactInfo}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
