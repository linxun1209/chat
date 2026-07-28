"use client";

import { useState } from "react";
import { Lightbulb, RefreshCw } from "lucide-react";

const topics = [
  "如果你有超能力，最想做什么？",
  "最近最开心的一件事是什么？",
  "推荐一部你最喜欢的电影或书",
  "你理想中的周末是什么样的？",
  "去过最难忘的旅行地是哪里？",
  "你做过最疯狂的事是什么？",
  "如果能和任何人共进晚餐，选谁？",
  "你小时候的梦想是什么？",
  "分享一首最近单曲循环的歌",
  "你人生中学到最重要的一课是什么？",
  "如果可以穿越回去，你会对10年前的自己说什么？",
  "你最想拥有什么技能？",
  "最近有在追什么剧或综艺吗？",
  "你做过最尴尬的事是什么？",
  "如果能去任何地方生活一年，选哪里？",
  "你最近在为什么事情烦恼？",
  "你最珍贵的回忆是什么？",
  "如果明天是世界末日，你今天会做什么？",
];

interface Props {
  onSelect: (topic: string) => void;
}

export function TopicPrompts({ onSelect }: Props) {
  const [currentTopic, setCurrentTopic] = useState(
    topics[Math.floor(Math.random() * topics.length)]
  );

  const shuffle = () => {
    let next: string;
    do {
      next = topics[Math.floor(Math.random() * topics.length)];
    } while (next === currentTopic);
    setCurrentTopic(next);
  };

  return (
    <div className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-primary-50 to-accent-50 dark:from-primary-900/20 dark:to-accent-900/20 rounded-xl border border-primary-100 dark:border-primary-800/30">
      <Lightbulb className="w-4 h-4 text-yellow-500 shrink-0" />
      <button
        onClick={() => onSelect(currentTopic)}
        className="flex-1 text-left text-sm text-slate-600 dark:text-slate-300 hover:text-primary-600 transition-colors truncate"
        title={currentTopic}
      >
        {currentTopic}
      </button>
      <button
        onClick={shuffle}
        className="p-1 rounded-lg hover:bg-white/50 dark:hover:bg-slate-700/50 transition-colors shrink-0"
        title="换一个话题"
      >
        <RefreshCw className="w-3.5 h-3.5 text-slate-400" />
      </button>
    </div>
  );
}
