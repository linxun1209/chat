"use client";

import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useStore } from "@/lib/store";
import { Crown, Check, Sparkles } from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;
}

const vipFeatures = [
  "筛选匹配对象的性别",
  "设置匹配对象的年龄范围",
  "优先匹配活跃用户",
  "专属VIP标识",
  "无广告体验",
];

export function VipModal({ open, onClose }: Props) {
  const { setVip } = useStore();

  const handleActivate = () => {
    setVip(true);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title="" className="max-w-sm">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
          <Crown className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold mb-1">开通VIP</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          解锁更多匹配权限
        </p>
      </div>

      <div className="space-y-3 mb-6">
        {vipFeatures.map((f, i) => (
          <div key={i} className="flex items-center gap-3 text-sm">
            <div className="w-6 h-6 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center shrink-0">
              <Check className="w-3.5 h-3.5 text-green-600" />
            </div>
            <span>{f}</span>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 rounded-xl p-4 mb-6 border border-yellow-200 dark:border-yellow-800/30">
        <div className="flex items-baseline justify-center gap-1 mb-1">
          <span className="text-3xl font-bold text-amber-600">¥9.9</span>
          <span className="text-slate-400 text-sm">/月</span>
        </div>
        <Badge variant="vip" className="mx-auto block w-fit">
          限时优惠
        </Badge>
      </div>

      <Button
        className="w-full bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-600 hover:to-amber-600 text-white border-none"
        size="lg"
        onClick={handleActivate}
      >
        <Sparkles className="w-5 h-5 mr-1" />
        立即开通VIP
      </Button>
      <p className="text-[10px] text-slate-400 text-center mt-3">
        * 当前为演示版本，点击即可激活VIP
      </p>
    </Modal>
  );
}
