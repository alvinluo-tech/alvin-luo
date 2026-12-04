import type { Metadata } from "next";
import Link from "next/link";
import { T } from "@/components/i18n";
import NowLive from "@/components/NowLive";

export const metadata: Metadata = {
  title: "Now — 此刻",
  description: "我现在在做什么、学什么、玩什么。（nownownow.com 的个人版）",
};

/* 每隔一两个月更新这一页，保持“此刻”的真实性 */
const SECTIONS = [
  {
    title: "BUILDING",
    items: [
      {
        en: "Job hunting — applying for AI Agent & full-stack roles, polishing the portfolio and résumé",
        zh: "求职中 — 投递 AI Agent 与全栈岗位，同步打磨作品集和简历",
      },
      {
        en: "CoreLayer & Agent Handbook — keeping both flagship projects alive between interviews",
        zh: "CoreLayer 与 Agent Handbook — 面试间隙继续维护这两个旗舰项目",
      },
    ],
  },
  {
    title: "LEARNING",
    items: [
      {
        en: "Interview prep: algorithms & data structures, system design, and agent engineering deep dives",
        zh: "面试准备：算法与数据结构、系统设计，以及 Agent 工程的深挖",
      },
      {
        en: "Daily study & exams — a fixed study block every day, plus the exams that come with it",
        zh: "每天固定学习 + 考试 — 保持稳定的学习节奏，并按计划参加考试",
      },
    ],
  },
  {
    title: "LIVING",
    items: [
      {
        en: "Back in Guangzhou since 24 September — rebuilding a routine around applications, study and the gym",
        zh: "9 月 24 日回到广州 — 围绕投递、学习和健身重建日常节奏",
      },
      {
        en: "Bench 100KG as the baseline; planning where the next trip goes",
        zh: "以 100KG 卧推为基准线；顺便筹划下一趟旅行去哪儿",
      },
    ],
  },
];

export default function NowPage() {
  return (
    <main className="archive">
      <header className="archive-head">
        <p className="eyebrow">NOW — 此刻</p>
        <h1>
          <T
            en={
              <>
                What I&apos;m
                <br />
                up to now.
              </>
            }
            zh={<>最近在忙什么。</>}
          />
        </h1>
        <p className="archive-stats">
          <T
            en="Inspired by nownownow.com · last updated: December 2026"
            zh="灵感来自 nownownow.com · 上次更新：2026 年 12 月"
          />
        </p>
      </header>

      {/* 实时条：在读 / 音乐 / 代码 —— 自动同步，永不手更 */}
      <NowLive />

      {SECTIONS.map((s) => (
        <section className="archive-group" key={s.title}>
          <h2 className="group-title">
            {s.title}
            <span>
              <T en={`${s.items.length} items`} zh={`${s.items.length} 条`} />
            </span>
          </h2>
          <ul className="dot-list now-list">
            {s.items.map((item) => (
              <li key={item.en}>
                <T en={item.en} zh={item.zh} />
              </li>
            ))}
          </ul>
        </section>
      ))}

      <p className="archive-foot">
        <Link href="/">BACK TO HOME ↑</Link>
      </p>
    </main>
  );
}
