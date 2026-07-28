"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Cake } from "lucide-react";

interface Profile {
  name: string;
  age: number;
  gender: string;
  city: string;
  hobby: string;
  quote: string;
  avatarColor: string;
  avatarLetter: string;
}

interface Props {
  profile: Profile;
}

const genderLabel: Record<string, string> = {
  male: "男",
  female: "女",
};

export function ProfileCard({ profile }: Props) {
  return (
    <Card className="overflow-hidden animate-in fade-in zoom-in duration-300">
      <div className="h-2" style={{ backgroundColor: profile.avatarColor }} />
      <CardContent className="p-6 text-center">
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4 shadow-lg"
          style={{ backgroundColor: profile.avatarColor }}
        >
          {profile.avatarLetter}
        </div>
        <h3 className="text-xl font-bold mb-1">
          {profile.name}
          <span className="text-base text-slate-400 ml-2">{profile.age}岁</span>
        </h3>
        <Badge variant="accent" className="mb-4">
          {genderLabel[profile.gender] || profile.gender}
        </Badge>
        <div className="flex justify-center gap-4 text-sm text-slate-500 dark:text-slate-400 mb-3">
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            {profile.city}
          </span>
          <span className="flex items-center gap-1">
            <Cake className="w-3.5 h-3.5" />
            {profile.age}岁
          </span>
        </div>
        <div className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-3 mb-2">
          <p className="text-xs text-slate-400 mb-1">兴趣爱好</p>
          <p className="text-sm">{profile.hobby}</p>
        </div>
        <div className="bg-primary-50 dark:bg-primary-900/20 rounded-xl p-3">
          <p className="text-xs text-primary-400 mb-1">个人签名</p>
          <p className="text-sm italic text-primary-700 dark:text-primary-300">
            &ldquo;{profile.quote}&rdquo;
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
