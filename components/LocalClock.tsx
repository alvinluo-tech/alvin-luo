"use client";

import { useEffect, useState } from "react";
import { LIVE_STATUS } from "@/config/site";

/* 常驻城市实时时间 + 状态胶囊：让人看出这是一个在某个经纬度自律生活的活人。
   城市/时区统一来自 config/site.ts 的 LIVE_STATUS，换城市不用改这里。 */
const STATUS: { from: number; to: number; en: string; zh: string }[] = [
  { from: 0, to: 6, en: "Recharging (asleep)", zh: "充电中（睡觉）" },
  { from: 6, to: 9, en: "Gym & breakfast", zh: "晨练 + 早餐" },
  { from: 9, to: 12, en: "Applying & grinding", zh: "投递 + 刷题" },
  { from: 12, to: 14, en: "Lunch & a walk", zh: "午饭 + 散步" },
  { from: 14, to: 19, en: "Interview prep", zh: "面试准备 / 学习" },
  { from: 19, to: 23, en: "Review & reading", zh: "复盘 + 阅读" },
  { from: 23, to: 24, en: "Recharging (asleep)", zh: "充电中（睡觉）" },
];

export default function LocalClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 20_000);
    return () => clearInterval(id);
  }, []);

  // 服务端与首帧客户端渲染占位，避免 hydration 不匹配
  const time = now
    ? new Intl.DateTimeFormat("en-GB", {
        timeZone: LIVE_STATUS.timeZone,
        hour: "2-digit",
        minute: "2-digit",
      }).format(now)
    : "--:--";
  const hour = now
    ? Number(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: LIVE_STATUS.timeZone,
          hour: "2-digit",
          // h23 固定 0-23；部分引擎对 hour12:false 会输出 "24"，导致状态句落到兜底分支
          hourCycle: "h23",
        }).format(now),
      )
    : 12;
  const status = STATUS.find((s) => hour >= s.from && hour < s.to) ?? STATUS[2];

  return (
    <p className="local-clock" suppressHydrationWarning>
      <span className="lc-dot" aria-hidden="true" />
      <b>
        {LIVE_STATUS.city} {time}
      </b>
      <span className="lc-status">
        {now ? (
          <>
            · <span className="cn">{status.zh}</span> / {status.en}
          </>
        ) : (
          "· …"
        )}
      </span>
    </p>
  );
}
