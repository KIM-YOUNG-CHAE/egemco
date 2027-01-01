"use client";

import { AlertTriangle, ArrowRight, Check, Search } from "lucide-react";
import { useMemo, useState } from "react";
import {
  AUDITORS,
  AUDIT_KINDS,
  LOTS,
  getProduct,
  lotKey,
  type AuditKindId,
  type AuditorId,
} from "@/data/audit";

export interface Session {
  who: AuditorId;
  kind: AuditKindId;
  lotKey: string;
}

const GUIDE = [
  {
    q: "누가 오나요?",
    a: "식약처, 그리고 우리에게 제품을 맡긴 브랜드사에서 나옵니다. 식약처는 '감시'라고 부르지만 같은 것입니다.",
  },
  {
    q: "언제 오나요?",
    a: "정기로 나올 때가 있고, 수시로 나올 때가 있고, 문제가 생기면 특별로 나옵니다. 수시는 연락 없이 오기도 합니다.",
  },
  {
    q: "와서 무엇을 하나요?",
    a: "제품을 하나, 많으면 두 개 찍습니다. 잘 팔리는 제품이거나 클레임이 걸린 제품입니다. 그리고 로트와 제조일을 알려 주며 관련 기록을 전부 가져오라고 합니다.",
  },
  {
    q: "무엇을 확인하나요?",
    a: "원료가 들어올 때 붙은 로트 번호가 완제품까지 끊기지 않고 이어지는지, 수량이 맞는지, 누가 고친 흔적은 없는지를 봅니다. 칭량 지시서를 가장 많이 봅니다.",
  },
  {
    q: "당일에는 어떻게 진행되나요?",
    a: "감사관이 앉아서 말로 기록을 하나씩 부릅니다. 이 화면의 '받아 적기'를 켜 두면 부른 기록이 요청 목록에 쌓이고, 누르면 바로 열립니다.",
  },
];

function Step({ n, title, done, children }: { n: number; title: string; done: boolean; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-line bg-white p-5">
      <h2 className="flex items-center gap-2.5 text-[17px] font-bold">
        <span
          className={`grid h-7 w-7 place-items-center rounded-full text-[14px] ${
            done ? "bg-[#1f9d6b] text-white" : "bg-ink text-white"
          }`}
        >
          {done ? <Check size={16} /> : n}
        </span>
        {title}
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

export default function AuditStart({ onStart }: { onStart: (s: Session) => void }) {
  const [who, setWho] = useState<AuditorId | null>(null);
  const [kind, setKind] = useState<AuditKindId | null>(null);
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState<string | null>(null);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LOTS.map((l) => ({ l, p: getProduct(l.productId) })).filter(
      ({ l, p }) =>
        !q || p.name.toLowerCase().includes(q) || l.lot.includes(q) || l.madeOn.includes(q) || p.brand.includes(q),
    );
  }, [query]);

  const ready = who && kind && picked;

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto grid max-w-[1180px] grid-cols-[minmax(0,1fr)_360px] gap-6 px-6 py-8">
        <div className="flex flex-col gap-4">
          <header>
            <h1 className="text-[26px] font-bold tracking-tight">감사 대응</h1>
            <p className="text-sub">
              세 가지만 고르면 됩니다. 감사관이 찾는 기록이 한 화면에 모이고, 부르는 대로 바로 열어 보여 줄 수 있습니다.
            </p>
          </header>

          <Step n={1} title="누가 나왔나요?" done={!!who && !!kind}>
            <div className="grid grid-cols-2 gap-3">
              {AUDITORS.map((a) => (
                <button
                  key={a.id}
                  onClick={() => setWho(a.id)}
                  aria-pressed={who === a.id}
                  className={`rounded-xl border px-4 py-3 text-left ${
                    who === a.id ? "border-brand bg-brand-soft" : "border-line hover:border-[#c9cddb]"
                  }`}
                >
                  <span className="block text-[16px] font-bold">{a.label}</span>
                  <span className="mt-0.5 block text-[13px] leading-snug text-sub">{a.desc}</span>
                </button>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-3 gap-3">
              {AUDIT_KINDS.map((k) => (
                <button
                  key={k.id}
                  onClick={() => setKind(k.id)}
                  aria-pressed={kind === k.id}
                  className={`rounded-xl border px-4 py-2.5 text-left ${
                    kind === k.id ? "border-brand bg-brand-soft" : "border-line hover:border-[#c9cddb]"
                  }`}
                >
                  <span className="block font-bold">{k.label}</span>
                  <span className="block text-[13px] text-sub">{k.desc}</span>
                </button>
              ))}
            </div>
            <p className="mt-2 text-[13px] text-faint">
              잘 모르겠으면 감사관에게 받은 명함이나 공문을 보세요. 어느 쪽이든 보여 주는 기록은 같습니다.
            </p>
          </Step>

          <Step n={2} title="감사관이 지정한 제품과 로트를 고르세요" done={!!picked}>
            <p className="text-[14px] text-sub">
              감사관이 제품 이름과 로트 번호(또는 제조일)를 알려 줍니다. 들은 것 중 아무거나 입력하면 찾아 줍니다.
              &lsquo;로트&rsquo;는 같은 날 같은 조건으로 한 번에 만든 제품 묶음에 붙는 번호입니다.
            </p>
            <label className="mt-3 flex items-center gap-2 rounded-xl border border-line px-3 py-2.5 focus-within:border-brand">
              <Search size={18} className="text-faint" />
              <span className="sr-only">제품명, 로트 번호, 제조일로 찾기</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="제품명, 로트 번호, 제조일로 찾기 (예: 수분 크림, 2611-0412, 2026-11-04)"
                className="w-full bg-transparent outline-none placeholder:text-faint"
              />
            </label>
            <div className="mt-3 overflow-hidden rounded-xl border border-line">
              <table className="w-full text-left text-[14px]">
                <thead className="bg-canvas text-[13px] text-sub">
                  <tr>
                    <th className="px-4 py-2 font-semibold">제품</th>
                    <th className="px-4 py-2 font-semibold">로트 번호</th>
                    <th className="px-4 py-2 font-semibold">제조일</th>
                    <th className="px-4 py-2 font-semibold">브랜드사</th>
                    <th className="px-4 py-2 font-semibold">참고</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map(({ l, p }) => {
                    const key = lotKey(l);
                    const on = picked === key;
                    return (
                      <tr
                        key={key}
                        onClick={() => setPicked(key)}
                        className={`cursor-pointer border-t border-line ${on ? "bg-brand-soft" : "hover:bg-canvas"}`}
                      >
                        <td className="px-4 py-2.5">
                          <button
                            onClick={() => setPicked(key)}
                            aria-pressed={on}
                            className="flex items-center gap-2 text-left font-semibold"
                          >
                            <span
                              className={`grid h-4 w-4 place-items-center rounded-full border ${
                                on ? "border-brand bg-brand text-white" : "border-[#b9bdcb]"
                              }`}
                            >
                              {on && <Check size={11} />}
                            </span>
                            {p.name}
                          </button>
                        </td>
                        <td className="px-4 py-2.5 tabular-nums">{l.lot}</td>
                        <td className="px-4 py-2.5 tabular-nums">{l.madeOn}</td>
                        <td className="px-4 py-2.5">{p.brand}</td>
                        <td className="px-4 py-2.5">
                          {l.claim && (
                            <span className="inline-flex items-center gap-1 rounded bg-[#fff3d6] px-1.5 py-0.5 text-[12px] font-semibold text-[#7a5200]">
                              <AlertTriangle size={12} />
                              클레임 이력
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                  {rows.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-4 py-6 text-center text-sub">
                        찾는 로트가 없습니다. 로트 번호를 감사관에게 다시 확인해 보세요.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </Step>

          <Step n={3} title="기록 모아 보기" done={false}>
            <div className="flex items-center gap-4">
              <button
                disabled={!ready}
                onClick={() => ready && onStart({ who: who!, kind: kind!, lotKey: picked! })}
                className="flex items-center gap-2 rounded-xl bg-brand px-6 py-3 text-[16px] font-bold text-white hover:brightness-110 disabled:bg-[#c3c7d3]"
              >
                이 로트 기록 모아 보기
                <ArrowRight size={18} />
              </button>
              <span className="text-[14px] text-sub">
                {ready
                  ? "다음 화면에서 '감사 시작 · 받아 적기'를 누르면 감사관의 말을 받아 적기 시작합니다."
                  : "위의 1번과 2번을 먼저 골라 주세요."}
              </span>
            </div>
          </Step>
        </div>

        {/* 개선 3: 팀장이 화이트보드에 쓰며 설명하던 내용을 화면이 대신 알려 줍니다. */}
        <aside className="h-fit rounded-2xl border border-line bg-white p-5">
          <h2 className="text-[17px] font-bold">감사가 처음이라면</h2>
          <p className="mt-1 text-[13px] text-sub">1분이면 읽습니다. 몰라도 왼쪽 순서대로 하면 됩니다.</p>
          <dl className="mt-4 flex flex-col gap-4">
            {GUIDE.map((g) => (
              <div key={g.q}>
                <dt className="text-[14px] font-bold">{g.q}</dt>
                <dd className="mt-0.5 text-[14px] leading-relaxed text-ink/80">{g.a}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </div>
  );
}
