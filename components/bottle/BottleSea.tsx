"use client";

import { useState } from "react";
import { ThrowBottle } from "./ThrowBottle";
import { PickBottle } from "./PickBottle";

export function BottleSea() {
  const [mode, setMode] = useState<"throw" | "pick">("throw");

  return (
    <div className="space-y-8">
      {mode === "throw" ? (
        <ThrowBottle onPick={() => setMode("pick")} />
      ) : (
        <div>
          <PickBottle />
          <button
            onClick={() => setMode("throw")}
            className="mt-4 text-sm text-primary-600 hover:underline block text-center"
          >
            ← 我也要扔漂流瓶
          </button>
        </div>
      )}
    </div>
  );
}
