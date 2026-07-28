"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { getSocket } from "@/lib/socket";

interface Props {
  open: boolean;
  onClose: () => void;
  targetName: string;
}

const reasons = [
  "骚扰或不当言论",
  "广告推销",
  "色情内容",
  "冒充他人",
  "其他违规行为",
];

export function ReportModal({ open, onClose, targetName }: Props) {
  const [selected, setSelected] = useState<string>("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!selected) return;
    const socket = getSocket();
    socket.emit("report-user", { reason: selected, target: targetName });
    setSubmitted(true);
    setTimeout(() => {
      onClose();
      setSubmitted(false);
      setSelected("");
    }, 2000);
  };

  return (
    <Modal open={open} onClose={onClose} title="举报用户">
      {submitted ? (
        <div className="text-center py-4">
          <p className="text-green-600 font-medium">举报已提交，感谢你的反馈</p>
          <p className="text-sm text-slate-400 mt-1">我们会在24小时内处理</p>
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-sm text-slate-500">
            举报 <strong>{targetName}</strong> 的原因：
          </p>
          {reasons.map((r) => (
            <button
              key={r}
              onClick={() => setSelected(r)}
              className={`w-full text-left px-4 py-3 rounded-xl text-sm border transition-all ${
                selected === r
                  ? "border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300"
                  : "border-slate-200 dark:border-slate-600 hover:border-slate-300"
              }`}
            >
              {r}
            </button>
          ))}
          <Button
            variant="danger"
            className="w-full mt-2"
            onClick={handleSubmit}
            disabled={!selected}
          >
            提交举报
          </Button>
        </div>
      )}
    </Modal>
  );
}
