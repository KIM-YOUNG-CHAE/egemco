"use client";

import {
  ArrowRight,
  BookOpen,
  Boxes,
  ChevronUp,
  ClipboardCheck,
  Download,
  FileSpreadsheet,
  FileText,
  FlaskConical,
  Link2,
  ListChecks,
  Lock,
  MessageCircle,
  MessagesSquare,
  Mic,
  Paperclip,
  SearchCheck,
  ShoppingCart,
  Truck,
} from "lucide-react";
import { useState } from "react";
import { Logo } from "./Sidebar";

// 개선 2: '검사 조회' 아이콘이 감사 대응(클립보드)과 같아 헷갈려서 다른 모양으로 바꿨습니다.
const SHORTCUTS = [
  { label: "입고 조회", icon: Download },
  { label: "검사 조회", icon: SearchCheck },
  { label: "로트 추적", icon: Link2 },
  { label: "생산 조회", icon: FlaskConical },
  { label: "재고 조회", icon: Boxes },
  { label: "영업·출고", icon: Truck },
  { label: "구매·발주", icon: ShoppingCart },
  { label: "BOM 조회", icon: FileText },
];

interface Props {
  onOpenAudit: () => void;
  notify: (m: string) => void;
}

export default function ChatHome({ onOpenAudit, notify }: Props) {
  const [text, setText] = useState("");
  const demo = () => notify("예시 화면입니다. 대화 기능은 모양만 보여 줍니다.");

  return (
    <div className="flex h-full flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto flex w-full max-w-[860px] flex-col items-center px-6 pb-8 pt-12">
          <Logo size={64} />
          <h1 className="mt-5 text-[30px] font-bold tracking-tight">무엇을 도와드릴까요?</h1>
          <p className="mt-2 text-center text-sub">
            사용방법 · 데이터조회 · 일상 질문까지 바로 답변해 드립니다.
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-[14px] font-medium">
            <Lock size={14} />
            대화 내용은 회사 관리자도, 동료도 볼 수 없어요
          </p>

          {/* 개선 2: 첫 화면 가운데, 가로 전체를 쓰는 감사 대응 카드 */}
          <section
            aria-label="감사 대응"
            className="mt-8 w-full rounded-2xl border border-brand/30 bg-brand-soft p-5"
          >
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand text-white">
                <ClipboardCheck size={24} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-[19px] font-bold">감사 대응</h2>
                  <span className="rounded bg-[#f0386b] px-1.5 py-px text-[11px] font-bold text-white">
                    새 기능
                  </span>
                </div>
                <p className="mt-1 text-[15px] text-ink/80">
                  감사관이 지정한 제품과 로트를 고르면, 찾아오라는 기록이 공정 순서대로 한 화면에 모입니다.
                  더 이상 화면을 돌아다니며 찾고 엑셀에 붙이지 않아도 됩니다.
                </p>
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[14px] text-ink/80">
                  <li className="flex items-center gap-1.5">
                    <ListChecks size={16} className="text-brand" />
                    기록을 한 화면에 모아 보기
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Mic size={16} className="text-brand" />
                    감사관 말 받아 적고 요청 목록 만들기
                  </li>
                  <li className="flex items-center gap-1.5">
                    <FileSpreadsheet size={16} className="text-brand" />
                    엑셀로 한 번에 받기
                  </li>
                </ul>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3 pl-16">
              <button
                onClick={onOpenAudit}
                className="flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-[15px] font-bold text-white hover:brightness-110"
              >
                감사관이 왔어요 · 지금 시작하기
                <ArrowRight size={18} />
              </button>
              <button
                onClick={onOpenAudit}
                className="rounded-xl border border-brand/40 bg-white px-5 py-3 text-[15px] font-semibold text-brand hover:bg-white/70"
              >
                감사가 처음이에요 · 미리 둘러보기
              </button>
            </div>
          </section>

          <button
            onClick={demo}
            className="mt-4 flex w-full items-center gap-4 rounded-2xl border border-line bg-white px-5 py-4 text-left hover:border-[#c9cddb]"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-line">
              <MessageCircle size={18} />
            </span>
            <span className="flex-1">
              <span className="block font-semibold">이번 달 수입검사 부적합 현황</span>
              <span className="block text-[13px] text-faint">마지막 대화 이어가기 · 오늘 오전 9:12</span>
            </span>
            <ArrowRight size={18} className="text-faint" />
          </button>

          <div className="mt-3 grid w-full grid-cols-2 gap-3">
            {[
              { label: "사용방법 문의", icon: BookOpen },
              { label: "무엇이든 물어보기", icon: MessagesSquare },
            ].map((s) => (
              <button
                key={s.label}
                onClick={demo}
                className="flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3.5 text-left font-semibold hover:border-[#c9cddb]"
              >
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#eef2f8] text-[#3a5a8c]">
                  <s.icon size={18} />
                </span>
                {s.label}
              </button>
            ))}
          </div>
          <div className="mt-3 grid w-full grid-cols-4 gap-3">
            {SHORTCUTS.map((s) => (
              <button
                key={s.label}
                onClick={demo}
                className="flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3.5 text-left font-semibold hover:border-[#c9cddb]"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#eef2f8] text-[#3a5a8c]">
                  <s.icon size={18} />
                </span>
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="px-6 pb-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            demo();
            setText("");
          }}
          className="mx-auto flex w-full max-w-[1000px] items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 shadow-sm"
        >
          <button
            type="button"
            onClick={demo}
            className="grid h-10 w-10 place-items-center rounded-xl border border-line text-sub"
            aria-label="파일 첨부"
          >
            <Paperclip size={18} />
          </button>
          <label className="flex-1">
            <span className="sr-only">질문 입력</span>
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="검사·입고·로트 추적 데이터나 사용법을 물어보세요..."
              className="w-full bg-transparent text-[15px] outline-none placeholder:text-faint"
            />
            <span className="block text-[12px] text-faint">Enter 전송 · Shift+Enter 줄바꿈</span>
          </label>
          <button
            type="button"
            onClick={demo}
            className="flex items-center gap-1 rounded-lg border border-line px-3 py-1.5 text-[14px]"
          >
            보통 <ChevronUp size={14} />
          </button>
          <button
            type="submit"
            className="grid h-11 w-11 place-items-center rounded-xl bg-ink text-white"
            aria-label="보내기"
          >
            <ArrowRight size={20} />
          </button>
        </form>
        <p className="mt-2 text-center text-[12px] text-faint">
          GemOPTIC은 실수할 수 있습니다. 중요한 수치는 CEP에서 한 번 더 확인하세요.
        </p>
      </div>
    </div>
  );
}
