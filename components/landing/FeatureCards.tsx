import { MessageCircle, FlaskRound, Gift, Search, Shield, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: MessageCircle,
    title: "匿名随机聊天",
    desc: "无需注册，一键匹配陌生人。保护隐私，畅所欲言。",
    color: "text-primary-500 bg-primary-50 dark:bg-primary-900/20",
  },
  {
    icon: FlaskRound,
    title: "漂流瓶",
    desc: "写下你的心事扔进大海，随机捡起陌生人的故事。",
    color: "text-accent-500 bg-accent-50 dark:bg-accent-900/20",
  },
  {
    icon: Gift,
    title: "盲盒交友",
    desc: "像拆盲盒一样认识新朋友，每一次打开都是惊喜。",
    color: "text-yellow-500 bg-yellow-50 dark:bg-yellow-900/20",
  },
  {
    icon: Search,
    title: "寻人区",
    desc: "和聊得来的人走散了？发帖寻找那个TA。",
    color: "text-green-500 bg-green-50 dark:bg-green-900/20",
  },
  {
    icon: Shield,
    title: "隐私保护",
    desc: "聊天内容仅存在于内存，离开即消失，无痕匿名。",
    color: "text-purple-500 bg-purple-50 dark:bg-purple-900/20",
  },
  {
    icon: Zap,
    title: "话题破冰",
    desc: "不知道聊什么？一键获取趣味话题，告别尴尬。",
    color: "text-cyan-500 bg-cyan-50 dark:bg-cyan-900/20",
  },
];

export function FeatureCards() {
  return (
    <section className="py-20 px-4 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-4">
        丰富的匿名社交玩法
      </h2>
      <p className="text-slate-500 dark:text-slate-400 text-center mb-12 max-w-lg mx-auto">
        多种方式，让你找到最适合自己的社交节奏
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((f) => {
          const Icon = f.icon;
          return (
            <Card key={f.title} className="hover:shadow-md transition-shadow group">
              <CardContent className="p-6">
                <div className={`w-12 h-12 rounded-xl ${f.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                  {f.desc}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
