"use client";

import {
  ChevronDown,
  ClipboardCheck,
  MessageSquare,
  Mic,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Search,
  Star,
} from "lucide-react";
import type { View } from "./App";

const TABS: { id: View; label: string; desc: string; icon: typeof Mic; isNew?: boolean }[] = [
  { id: "chat", label: "대화", desc: "MES 정보 물어보기", icon: MessageSquare },
  { id: "meeting", label: "회의록", desc: "회의 녹음·정리", icon: Mic },
  { id: "audit", label: "감사 대응", desc: "감사관이 찾는 기록 모아 보기", icon: ClipboardCheck, isNew: true },
];

const FAVORITES = ["오늘 검사 현황 종류별 건수", "이번달 입고 원료 목록"];
const RECENT: [string, string[]][] = [
  ["오늘", ["이번 달 수입검사 부적합 현황", "오늘 입고된 자재"]],
  ["어제", ["11월 생산 실적 요약", "수분 크림 50ml 재고"]],
  ["지난 7일", ["칭량POP 사용방법", "로트 2611-0412 추적", "거래처 납기 지연 사과 메일"]],
];

export function Logo({ size = 40 }: { size?: number }) {
  return (
    <span
      className="grid shrink-0 place-items-center rounded-xl border border-line bg-white shadow-sm"
      style={{ width: size, height: size }}
      aria-hidden
    >
      <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24" fill="none">
        <defs>
          <linearGradient id="gem" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ff9f1c" />
            <stop offset="0.5" stopColor="#f0386b" />
            <stop offset="1" stopColor="#12b5a6" />
          </linearGradient>
        </defs>
        <path
          d="M20 12a8 8 0 1 0-8 8h7"
          stroke="url(#gem)"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle cx="10" cy="11" r="1.3" fill="#1c1c1f" />
        <circle cx="14" cy="11" r="1.3" fill="#1c1c1f" />
      </svg>
    </span>
  );
}

interface Props {
  view: View;
  onView: (v: View) => void;
  collapsed: boolean;
  onToggle: () => void;
  notify: (m: string) => void;
}

export default function Sidebar({ view, onView, collapsed, onToggle, notify }: Props) {
  const demo = () => notify("예시 화면입니다. 이 항목은 모양만 보여 줍니다.");

  if (collapsed) {
    return (
      <aside className="flex w-[84px] shrink-0 flex-col items-center border-r border-line bg-white py-4">
        <Logo size={40} />
        <button
          onClick={onToggle}
          className="mt-3 grid h-9 w-9 place-items-center rounded-lg text-sub hover:bg-canvas"
          aria-label="메뉴 펼치기"
          title="메뉴 펼치기"
        >
          <PanelLeftOpen size={18} />
        </button>
        <nav className="mt-3 flex w-full flex-col gap-1 px-2" aria-label="기능">
          {TABS.map((t) => {
            const active = view === t.id;
            return (
              <button
                key={t.id}
                onClick={() => onView(t.id)}
                aria-current={active ? "page" : undefined}
                className={`relative flex flex-col items-center gap-1 rounded-xl px-1 py-2.5 text-[12px] font-semibold leading-tight ${
                  active ? "bg-ink text-white" : "text-sub hover:bg-canvas"
                }`}
              >
                <t.icon size={19} />
                {t.label}
                {t.isNew && !active && (
                  <span className="absolute right-2 top-1.5 h-2 w-2 rounded-full bg-[#f0386b]" />
                )}
              </button>
            );
          })}
        </nav>
      </aside>
    );
  }

  return (
    <aside className="flex w-[272px] shrink-0 flex-col border-r border-line bg-white">
      <div className="flex items-center gap-3 px-4 pt-4">
        <Logo />
        <div className="min-w-0 flex-1">
          <div className="text-[16px] font-bold leading-tight">GemOPTIC</div>
          <div className="truncate text-[12px] text-faint">eGemco CEP 업무 AI 어시스턴트</div>
        </div>
        <button
          onClick={onToggle}
          className="grid h-8 w-8 place-items-center rounded-lg text-faint hover:bg-canvas"
          aria-label="메뉴 접기"
          title="메뉴 접기"
        >
          <PanelLeftClose size={18} />
        </button>
      </div>

      {/* 개선 1: 아이콘만 있던 탭을 이름과 설명이 보이는 목록으로 바꿨습니다. */}
      <nav className="mt-4 flex flex-col gap-1 px-3" aria-label="기능">
        {TABS.map((t) => {
          const active = view === t.id;
          return (
            <button
              key={t.id}
              onClick={() => onView(t.id)}
              aria-current={active ? "page" : undefined}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-left ${
                active ? "bg-ink text-white" : "hover:bg-canvas"
              }`}
            >
              <t.icon size={19} className={active ? "" : "text-sub"} />
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2 text-[15px] font-semibold leading-tight">
                  {t.label}
                  {t.isNew && (
                    <span className="rounded bg-[#f0386b] px-1.5 py-px text-[10px] font-bold text-white">
                      NEW
                    </span>
                  )}
                </span>
                <span className={`block truncate text-[12px] ${active ? "text-white/70" : "text-faint"}`}>
                  {t.desc}
                </span>
              </span>
            </button>
          );
        })}
      </nav>

      <div className="mt-4 px-3">
        <button
          onClick={demo}
          className="flex w-full items-center gap-2 rounded-xl border border-line px-3 py-2 text-left text-[14px] text-faint hover:bg-canvas"
        >
          <Search size={16} />
          <span className="flex-1">대화·회의록·감사 검색</span>
          <kbd className="rounded border border-line px-1.5 text-[11px]">Ctrl K</kbd>
        </button>
        <button
          onClick={() => {
            onView("chat");
            demo();
          }}
          className="mt-2 flex w-full items-center gap-2 rounded-xl border border-line px-3 py-2 text-left text-[14px] font-semibold hover:bg-canvas"
        >
          <Plus size={16} />새 대화 시작
        </button>
      </div>

      <div className="mt-4 min-h-0 flex-1 overflow-y-auto px-3 pb-3">
        <div className="px-2 text-[12px] text-faint">자주 쓰는 질문</div>
        {FAVORITES.map((q) => (
          <button
            key={q}
            onClick={demo}
            className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-[14px] hover:bg-canvas"
          >
            <Star size={14} className="shrink-0 text-[#d9822b]" />
            <span className="truncate">{q}</span>
          </button>
        ))}
        <div className="mt-4 px-2 text-[12px] text-faint">최근 대화</div>
        {RECENT.map(([day, items]) => (
          <div key={day}>
            <div className="mt-2 px-2 text-[11px] text-faint">{day}</div>
            {items.map((q) => (
              <button
                key={q}
                onClick={demo}
                className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-[14px] hover:bg-canvas"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#c3c7d3]" />
                <span className="truncate">{q}</span>
              </button>
            ))}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 border-t border-line px-4 py-3">
        <span className="grid h-8 w-8 place-items-center rounded-full border border-line text-[13px] text-sub">
          김
        </span>
        <span className="text-[14px] font-semibold">김품질</span>
        <span className="text-[12px] text-faint">· 품질팀</span>
        <ChevronDown size={16} className="ml-auto text-faint" />
      </div>
    </aside>
  );
}
