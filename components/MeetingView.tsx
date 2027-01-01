"use client";

import { CalendarDays, Clock, Mic, Users } from "lucide-react";

const NOTES = [
  { title: "12월 품질 주간 회의", date: "2026-12-28", min: 42, people: 6 },
  { title: "라온뷰티 신제품 사양 협의", date: "2026-12-22", min: 65, people: 5 },
  { title: "원료 공급사 변경 검토", date: "2026-12-15", min: 31, people: 4 },
];

// 기존 기능입니다. 이번 개선 범위가 아니라서 모양만 보여 줍니다.
export default function MeetingView({ notify }: { notify: (m: string) => void }) {
  const demo = () => notify("예시 화면입니다. 회의록 기능은 모양만 보여 줍니다.");
  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-[860px] px-6 py-10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-[24px] font-bold">회의록</h1>
            <p className="text-sub">회의를 녹음하면 내용을 받아 적고 요약해 드립니다.</p>
          </div>
          <button
            onClick={demo}
            className="flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 font-semibold text-white"
          >
            <Mic size={18} />새 회의 녹음
          </button>
        </div>

        <ul className="mt-6 flex flex-col gap-3">
          {NOTES.map((n) => (
            <li key={n.title}>
              <button
                onClick={demo}
                className="flex w-full items-center gap-4 rounded-2xl border border-line bg-white px-5 py-4 text-left hover:border-[#c9cddb]"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#eef2f8] text-[#3a5a8c]">
                  <Mic size={18} />
                </span>
                <span className="flex-1">
                  <span className="block font-semibold">{n.title}</span>
                  <span className="mt-0.5 flex gap-4 text-[13px] text-faint">
                    <span className="flex items-center gap-1">
                      <CalendarDays size={13} />
                      {n.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={13} />
                      {n.min}분
                    </span>
                    <span className="flex items-center gap-1">
                      <Users size={13} />
                      {n.people}명
                    </span>
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        <p className="mt-6 rounded-xl border border-dashed border-line px-4 py-3 text-[14px] text-sub">
          감사 당일에 감사관의 말을 받아 적는 기능은 <b>감사 대응</b> 안에 따로 있습니다. 회의록과 달리,
          받아 적은 말에서 요청을 뽑아 기록과 바로 연결해 줍니다.
        </p>
      </div>
    </div>
  );
}
