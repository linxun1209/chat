"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Send, Check } from "lucide-react";
import { useStore } from "@/lib/store";

interface Props {
  onPosted: () => void;
}

export function PostForm({ onPosted }: Props) {
  const { identity } = useStore();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [loading, setLoading] = useState(false);
  const [posted, setPosted] = useState(false);

  const handleSubmit = async () => {
    if (!title.trim() || !content.trim() || !identity) return;
    setLoading(true);
    try {
      await fetch("/api/lost-found", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          content: content.trim(),
          authorName: identity.name,
          contactInfo: contactInfo.trim(),
        }),
      });
      setPosted(true);
      setTitle("");
      setContent("");
      setContactInfo("");
      setTimeout(() => {
        setPosted(false);
        onPosted();
      }, 1500);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardContent className="p-5 space-y-4">
        <h3 className="font-semibold">发布寻人帖</h3>
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="标题（例如：寻找昨晚聊得很投缘的你）"
          maxLength={50}
        />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="描述你寻找的人的特征、聊天内容等..."
          maxLength={500}
          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 resize-none h-24 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
        <Input
          value={contactInfo}
          onChange={(e) => setContactInfo(e.target.value)}
          placeholder="联系方式（选填）"
        />
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">{content.length}/500</span>
          <Button onClick={handleSubmit} disabled={!title.trim() || !content.trim() || loading}>
            {posted ? (
              <><Check className="w-4 h-4 mr-1" /> 已发布</>
            ) : (
              <><Send className="w-4 h-4 mr-1" /> 发布</>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
