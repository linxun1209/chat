const adjectives = [
  "快乐的", "安静的", "活泼的", "温暖的", "勇敢的", "温柔的", "可爱的", "酷酷的",
  "神秘的", "阳光的", "甜甜的", "清新的", "机智的", "调皮的", "深情的", "随性的",
  "文艺的", "热心的", "傲娇的", "呆萌的", "高冷的", "软萌的", "率真的", "洒脱的",
  "有趣的", "浪漫的", "知性的", "活力的", "潇洒的", "含蓄的",
];

const nouns = [
  "猫咪", "星星", "月亮", "阳光", "微风", "云朵", "樱花", "海浪",
  "奶茶", "咖啡", "布丁", "糖果", "饼干", "蛋糕", "冰淇淋", "巧克力",
  "熊猫", "兔子", "狐狸", "小鹿", "鲸鱼", "海豚", "蝴蝶", "小鸟",
  "吉他", "钢琴", "画笔", "书本", "相机", "耳机",
];

const avatarColors = [
  "#FF6B6B", "#51CF66", "#339AF0", "#F06595", "#845EF7",
  "#FCC419", "#20C997", "#FF922B", "#748FFC", "#E64980",
];

export interface AnonymousIdentity {
  id: string;
  name: string;
  avatarColor: string;
  avatarLetter: string;
}

export function generateIdentity(): AnonymousIdentity {
  const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
  const noun = nouns[Math.floor(Math.random() * nouns.length)];
  const color = avatarColors[Math.floor(Math.random() * avatarColors.length)];
  return {
    id: Math.random().toString(36).substring(2, 10),
    name: `${adj}${noun}`,
    avatarColor: color,
    avatarLetter: noun.charAt(0),
  };
}
