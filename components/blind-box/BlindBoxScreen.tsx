"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ProfileCard } from "./ProfileCard";
import { Gift, Sparkles } from "lucide-react";

function generateRandomProfile() {
  const names = ["小雨", "晴天", "星星", "月光", "清风", "暖阳", "白云", "彩虹", "小雪", "夏至"];
  const cities = ["北京", "上海", "深圳", "杭州", "成都", "武汉", "南京", "广州", "重庆", "西安"];
  const hobbies = [
    "摄影、旅行、美食",
    "看书、写作、咖啡",
    "健身、跑步、瑜伽",
    "音乐、吉他、唱歌",
    "画画、看展、设计",
    "打游戏、动漫、Cosplay",
    "做饭、烘焙、养猫",
    "登山、露营、骑行",
  ];
  const quotes = [
    "生活不止眼前的苟且",
    "愿所有美好如期而至",
    "做一个温暖的人",
    "知足且上进，温柔且坚定",
    "保持热爱，奔赴山海",
    "慢慢来，会好的",
    "一切都是最好的安排",
    "心有山海，静而无边",
  ];
  const colors = ["#FF6B6B", "#51CF66", "#339AF0", "#F06595", "#845EF7", "#FCC419", "#20C997"];
  const name = names[Math.floor(Math.random() * names.length)];

  return {
    name,
    age: Math.floor(Math.random() * 15) + 18,
    gender: Math.random() > 0.5 ? "male" : "female",
    city: cities[Math.floor(Math.random() * cities.length)],
    hobby: hobbies[Math.floor(Math.random() * hobbies.length)],
    quote: quotes[Math.floor(Math.random() * quotes.length)],
    avatarColor: colors[Math.floor(Math.random() * colors.length)],
    avatarLetter: name.charAt(0),
  };
}

export function BlindBoxScreen() {
  const [profile, setProfile] = useState<ReturnType<typeof generateRandomProfile> | null>(null);
  const [opened, setOpened] = useState(false);

  const openBox = () => {
    setProfile(generateRandomProfile());
    setOpened(true);
  };

  return (
    <div className="text-center">
      {!opened ? (
        <div className="py-12">
          <div className="relative w-32 h-32 mx-auto mb-8">
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 to-pink-500 rounded-3xl animate-pulse-slow shadow-xl" />
            <div className="absolute inset-2 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center">
              <Gift className="w-12 h-12 text-yellow-500" />
            </div>
            <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-yellow-400 animate-pulse" />
          </div>
          <h2 className="text-2xl font-bold mb-3">盲盒交友</h2>
          <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-sm mx-auto">
            像拆盲盒一样认识新朋友
            <br />
            每一次打开都是未知的惊喜
          </p>
          <Button size="lg" onClick={openBox}>
            <Sparkles className="w-5 h-5 mr-1" />
            拆一个盲盒
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          <ProfileCard profile={profile!} />
          <div className="flex justify-center gap-2">
            <Button variant="outline" onClick={openBox}>
              再拆一个
            </Button>
            <Button variant="ghost" onClick={() => setOpened(false)}>
              重置
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
