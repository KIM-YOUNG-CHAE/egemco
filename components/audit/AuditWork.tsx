"use client";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  FileSpreadsheet,
  FlaskConical,
  Mic,
  Pause,
  Play,
  SkipForward,
  Square,
  Star,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  AUDITORS,
  AUDIT_KINDS,
  STAGES,
  buildRecords,
  buildScript,
  findLot,
  getProduct,
} from "@/data/audit";
import type { Session } from "./AuditStart";
import RecordDetail, { KindTag } from "./RecordDetail";

export interface Req {
  id: string;
  recordId: string;
  label: string;
  quote: string;
  at: number;
  status: "wait" | "shown";
  shownAt?: number;
}

export interface Line {
  speaker: "감사관" | "우리";
  text: string;
  at: number;
  labels: string[];
}

export interface AuditResult {
  reqs: Req[];
  lines: Line[];
  elapsed: number;
}

export const clock = (s: number) =>
  `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

type RecState = "idle" | "rec" | "paused";

interface Props {
  session: Session;
  notify: (m: string) => void;
  onBack: () => void;
  onEnd: (r: AuditResult) => void;
}

export default function AuditWork({ session, notify, onBack, onEnd }: Props) {
  const lot = findLot(session.lotKey);
  const product = getProduct(lot.productId);
  const records = useMemo(() => buildRecords(lot), [lot]);
  const script = useMemo(() => buildScript(lot), [lot]);

  const [selected, setSelected] = useState("overview");
  const [rec, setRec] = useState<RecState>("idle");
  const [idx, setIdx] = useState(0);
  const [typed, setTyped] = useState(-1);
  const [lines, setLines] = useState<Line[]>([]);
  const [reqs, setReqs] = useState<Req[]>([]);
  const [elapsed, setElapsed] = useState(0);
  const [tab, setTab] = useState<"reqs" | "text">("reqs");

  const elapsedRef = useRef(0);
  const detailRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  const commit = (i: number) => {
    const line = script[i];
    if (!line) return;
    const at = elapsedRef.current;
    const added: Req[] = (line.requests ?? []).map(([recordId, label], k) => ({
      id: `${i}-${k}`,
      recordId,
      label,
      quote: line.text,
      at,
      status: "wait",
    }));
    setLines((ls) =>
      ls.length > i ? ls : [...ls, { speaker: line.speaker, text: line.text, at, labels: added.map((a) => a.label) }],
    );
    setReqs((rs) => (rs.some((r) => r.id.startsWith(`${i}-`)) ? rs : [...rs, ...added]));
    setIdx(i + 1);
    setTyped(-1);
  };

  // 받아 적기 흉내: 준비된 대본을 시간에 맞춰 한 글자씩 보여 줍니다. 마이크와 서버는 쓰지 않습니다.
  useEffect(() => {
    if (rec !== "rec" || idx >= script.length) return;
    const line = script[idx];
    const t =
      typed < 0
        ? setTimeout(() => setTyped(0), line.gap)
        : typed < line.text.length
          ? setTimeout(() => setTyped((n) => Math.min(line.text.length, n + 2)), 45)
          : setTimeout(() => commit(idx), 350);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rec, idx, typed, script]);

  useEffect(() => {
    if (rec !== "rec") return;
    const t = setInterval(() => {
      elapsedRef.current += 1;
      setElapsed(elapsedRef.current);
    }, 1000);
    return () => clearInterval(t);
  }, [rec]);

  useEffect(() => {
    if (textRef.current) textRef.current.scrollTop = textRef.current.scrollHeight;
  }, [lines, typed, tab]);

  const open = (recordId: string) => {
    setSelected(recordId);
    setReqs((rs) =>
      rs.map((r) =>
        r.recordId === recordId && r.status === "wait"
          ? { ...r, status: "shown", shownAt: elapsedRef.current }
          : r,
      ),
    );
    if (detailRef.current) detailRef.current.scrollTop = 0;
  };

  const waiting = reqs.filter((r) => r.status === "wait");
  const shown = reqs.filter((r) => r.status === "shown");
  const next = waiting[0];
  const record = records.find((r) => r.id === selected)!;
  const who = AUDITORS.find((a) => a.id === session.who)!;
  const kind = AUDIT_KINDS.find((k) => k.id === session.kind)!;
  const typing = rec !== "idle" && idx < script.length && typed >= 0 ? script[idx] : null;
  const scriptDone = idx >= script.length;

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center gap-3 border-b border-line bg-white px-5 py-3">
        <button
          onClick={() => {
            if (reqs.length === 0 || window.confirm("받아 적은 내용과 요청 목록이 지워집니다. 로트를 다시 고를까요?")) onBack();
          }}
          className="flex items-center gap-1 rounded-lg px-2 py-1.5 text-[14px] text-sub hover:bg-canvas"
        >
          <ArrowLeft size={16} />
          로트 다시 고르기
        </button>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h1 className="truncate text-[18px] font-bold">{product.name}</h1>
            <span className="rounded-md bg-ink px-2 py-0.5 text-[13px] font-bold tabular-nums text-white">
              로트 {lot.lot}
            </span>
            <span className="text-[14px] tabular-nums text-sub">제조일 {lot.madeOn}</span>
          </div>
          <div className="text-[13px] text-faint">
            {who.id === "mfds" ? `식약처 감시 · ${kind.label} · 브랜드사 ${product.brand}` : `브랜드사(${product.brand}) 감사 · ${kind.label}`}
          </div>
        </div>
        <span className="flex items-center gap-1 rounded-md border border-dashed border-[#b9bdcb] px-2 py-1 text-[12px] text-sub">
          <FlaskConical size={13} />
          시연용 예시 데이터
        </span>
        <button
          onClick={() =>
            notify(
              `예시 화면입니다. 실제로는 「${product.name}_${lot.lot}_감사기록.xlsx」 파일 하나로 기록 전체가 내려받아집니다.`,
            )
          }
          className="flex items-center gap-2 rounded-xl border border-line px-3.5 py-2 text-[14px] font-semibold hover:bg-canvas"
        >
          <FileSpreadsheet size={17} className="text-[#176b4a]" />
          기록 전체 엑셀로 받기
        </button>
        <button
          onClick={() => {
            if (rec === "rec") setRec("paused");
            onEnd({ reqs, lines, elapsed: elapsedRef.current });
          }}
          className="flex items-center gap-2 rounded-xl bg-ink px-3.5 py-2 text-[14px] font-semibold text-white"
        >
          <Square size={14} fill="currentColor" />
          감사 종료
        </button>
      </header>

      <div className="flex min-h-0 flex-1">
        {/* 왼쪽: 공정 순서대로 나열한 기록 목록 */}
        <nav aria-label="기록 목록" className="w-[252px] shrink-0 overflow-y-auto border-r border-line bg-white px-2.5 py-3">
          {STAGES.map((s) => {
            const items = records.filter((r) => r.stage === s.id);
            return (
              <div key={s.id} className="mb-3">
                <div className="px-2">
                  <div className="text-[13px] font-bold">{s.label}</div>
                  <div className="text-[11.5px] leading-tight text-faint">{s.hint}</div>
                </div>
                <ul className="mt-1">
                  {items.map((r) => {
                    const on = r.id === selected;
                    const isWaiting = waiting.some((q) => q.recordId === r.id);
                    const isShown = !isWaiting && shown.some((q) => q.recordId === r.id);
                    return (
                      <li key={r.id}>
                        <button
                          onClick={() => open(r.id)}
                          aria-current={on ? "true" : undefined}
                          className={`flex w-full items-center gap-1.5 rounded-lg px-2 py-1.5 text-left text-[14px] ${
                            on ? "bg-brand-soft font-bold text-brand" : "hover:bg-canvas"
                          }`}
                        >
                          <span className="min-w-0 flex-1 truncate">{r.title}</span>
                          {r.top && <Star size={13} fill="#e0a200" className="shrink-0 text-[#e0a200]" aria-label="가장 많이 보는 기록" />}
                          {isWaiting && (
                            <span className="shrink-0 rounded bg-[#d9342b] px-1.5 py-px text-[11px] font-bold text-white">
                              요청
                            </span>
                          )}
                          {isShown && <Check size={14} className="shrink-0 text-[#1f9d6b]" aria-label="보여 줌" />}
                          <KindTag kind={r.kind} />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </nav>

        {/* 가운데: 지금 감사관에게 보여 주는 기록 */}
        <div ref={detailRef} className="min-w-0 flex-1 overflow-y-auto">
          {next && (
            <div className="pop-in sticky top-0 z-10 flex items-center gap-3 border-b border-[#f3b4af] bg-[#fff1f0] px-6 py-2.5">
              <span className="rounded bg-[#d9342b] px-2 py-0.5 text-[13px] font-bold text-white">
                대기 중인 요청 {waiting.length}건
              </span>
              <span className="min-w-0 flex-1 truncate text-[14px]">
                다음: <b>{next.label}</b>
                {waiting.length > 1 && <span className="text-sub"> · 그다음 {waiting[1].label}</span>}
              </span>
              <button
                onClick={() => open(next.recordId)}
                className="flex shrink-0 items-center gap-1.5 rounded-lg bg-[#d9342b] px-3.5 py-1.5 text-[14px] font-bold text-white"
              >
                {next.label} 열기
                <ArrowRight size={16} />
              </button>
            </div>
          )}
          <RecordDetail
            record={record}
            chain={
              record.id === "overview"
                ? { raw: product.ingredients.length - 1, bulkLot: `B${lot.lot.replace("-", "")}`, lot: lot.lot }
                : undefined
            }
          />
        </div>

        {/* 오른쪽: 받아 적기 패널 (개선 4, 5) */}
        <aside aria-label="받아 적기" className="flex w-[368px] shrink-0 flex-col border-l border-line bg-white">
          <div className="border-b border-line p-4">
            {rec === "idle" ? (
              <>
                <button
                  onClick={() => setRec("rec")}
                  className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#d9342b] px-4 py-4 text-[17px] font-bold text-white hover:brightness-110"
                >
                  <Mic size={22} />
                  감사 시작 · 받아 적기
                </button>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-sub">
                  감사관이 말로 부르는 기록을 대신 받아 적고, 요청 목록으로 만들어 줍니다. 손으로 적지 말고 화면만
                  보세요.
                </p>
              </>
            ) : (
              <>
                <div className="flex items-center gap-2.5">
                  <span
                    className={`h-3 w-3 rounded-full ${rec === "rec" ? "rec-dot bg-[#d9342b]" : "bg-[#b9bdcb]"}`}
                  />
                  <span className="text-[16px] font-bold">
                    {rec === "rec" ? "받아 적는 중" : "잠시 멈춤"}
                  </span>
                  <span className="text-[16px] tabular-nums text-sub">{clock(elapsed)}</span>
                  {rec === "rec" && (
                    <span className="ml-auto flex h-5 items-center gap-[3px]" aria-hidden>
                      {[0, 1, 2, 3, 4].map((i) => (
                        <span
                          key={i}
                          className="wave-bar h-full w-[3px] rounded bg-[#d9342b]"
                          style={{ animationDelay: `${i * 0.12}s` }}
                        />
                      ))}
                    </span>
                  )}
                </div>
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => setRec(rec === "rec" ? "paused" : "rec")}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-line py-2 text-[14px] font-semibold hover:bg-canvas"
                  >
                    {rec === "rec" ? <Pause size={15} /> : <Play size={15} />}
                    {rec === "rec" ? "잠시 멈춤" : "다시 받아 적기"}
                  </button>
                  <button
                    onClick={() => commit(idx)}
                    disabled={scriptDone}
                    title="시연용: 기다리지 않고 감사관의 다음 말을 바로 듣습니다"
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-dashed border-[#b9bdcb] py-2 text-[14px] text-sub hover:bg-canvas disabled:opacity-40"
                  >
                    <SkipForward size={15} />
                    다음 말 바로 듣기
                  </button>
                </div>
              </>
            )}
            <p className="mt-2.5 rounded-lg bg-canvas px-3 py-2 text-[12px] leading-snug text-sub">
              시연 화면입니다. 실제 마이크를 쓰지 않고, 준비된 감사관 대사가 흘러나옵니다.
            </p>
          </div>

          <div role="tablist" className="flex border-b border-line px-4">
            {(
              [
                ["reqs", "요청 목록"],
                ["text", "받아 적은 내용"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                role="tab"
                aria-selected={tab === id}
                onClick={() => setTab(id)}
                className={`-mb-px flex items-center gap-1.5 border-b-2 px-3 py-2.5 text-[14.5px] font-bold ${
                  tab === id ? "border-ink" : "border-transparent text-faint"
                }`}
              >
                {label}
                {id === "reqs" && waiting.length > 0 && (
                  <span className="rounded-full bg-[#d9342b] px-1.5 text-[12px] text-white">{waiting.length}</span>
                )}
              </button>
            ))}
          </div>

          {tab === "reqs" ? (
            <div className="min-h-0 flex-1 overflow-y-auto p-4">
              {reqs.length === 0 ? (
                <div className="text-[14px] leading-relaxed text-sub">
                  <p className="font-semibold text-ink">아직 요청이 없습니다.</p>
                  <ol className="mt-2 flex list-decimal flex-col gap-1.5 pl-5">
                    <li>위의 빨간 버튼을 누릅니다.</li>
                    <li>감사관이 기록을 부르면 여기에 한 줄씩 쌓입니다.</li>
                    <li>줄을 누르면 그 기록이 가운데에 열립니다.</li>
                    <li>하나를 보여 주는 동안 다른 것을 불러도 여기 남아 있으니 놓치지 않습니다.</li>
                  </ol>
                </div>
              ) : (
                <>
                  <div className="mb-2 flex items-center justify-between text-[13px] text-sub">
                    <span>
                      받은 요청 {reqs.length}건 · 보여 줌 {shown.length}건
                    </span>
                    {waiting.length === 0 && <span className="font-semibold text-[#176b4a]">모두 보여 줬습니다</span>}
                  </div>
                  <ul className="flex flex-col gap-2">
                    {[...waiting, ...shown].map((r) => {
                      const isWait = r.status === "wait";
                      return (
                        <li key={r.id} className="pop-in">
                          <button
                            onClick={() => open(r.recordId)}
                            className={`w-full rounded-xl border px-3.5 py-2.5 text-left ${
                              isWait
                                ? "border-[#f3b4af] bg-[#fff1f0] hover:border-[#d9342b]"
                                : "border-line bg-white hover:bg-canvas"
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <span
                                className={`rounded px-1.5 py-px text-[11.5px] font-bold ${
                                  isWait ? "bg-[#d9342b] text-white" : "bg-[#e5f5ee] text-[#176b4a]"
                                }`}
                              >
                                {isWait ? "대기" : "보여 줌"}
                              </span>
                              <span className={`flex-1 font-bold ${isWait ? "" : "text-sub"}`}>{r.label}</span>
                              <span className="text-[12px] tabular-nums text-faint">{clock(r.at)}</span>
                            </span>
                            <span className="mt-1 block truncate text-[13px] text-sub">&ldquo;{r.quote}&rdquo;</span>
                            {isWait && (
                              <span className="mt-1.5 flex items-center gap-1 text-[13px] font-bold text-[#b3261e]">
                                눌러서 이 기록 열기 <ArrowRight size={14} />
                              </span>
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </>
              )}
            </div>
          ) : (
            <div ref={textRef} className="min-h-0 flex-1 overflow-y-auto p-4">
              {lines.length === 0 && !typing && (
                <p className="text-[14px] text-sub">받아 적기를 시작하면 감사관의 말이 여기에 글로 나옵니다.</p>
              )}
              <ul className="flex flex-col gap-3">
                {lines.map((l, i) => (
                  <li key={i} className="text-[14px] leading-relaxed">
                    <div className="flex items-center gap-2 text-[12px]">
                      <span className="tabular-nums text-faint">{clock(l.at)}</span>
                      <span
                        className={`rounded px-1.5 py-px font-bold ${
                          l.speaker === "감사관" ? "bg-[#fdf1cf] text-[#6b4e00]" : "bg-[#dbe8ff] text-[#12408f]"
                        }`}
                      >
                        {l.speaker}
                      </span>
                    </div>
                    <p className="mt-0.5">{l.text}</p>
                    {l.labels.length > 0 && (
                      <p className="mt-1 flex flex-wrap gap-1">
                        {l.labels.map((x) => (
                          <span key={x} className="rounded bg-brand-soft px-1.5 py-px text-[12px] font-semibold text-brand">
                            요청으로 등록: {x}
                          </span>
                        ))}
                      </p>
                    )}
                  </li>
                ))}
                {typing && (
                  <li className="text-[14px] leading-relaxed">
                    <div className="flex items-center gap-2 text-[12px]">
                      <span className="tabular-nums text-faint">{clock(elapsed)}</span>
                      <span
                        className={`rounded px-1.5 py-px font-bold ${
                          typing.speaker === "감사관" ? "bg-[#fdf1cf] text-[#6b4e00]" : "bg-[#dbe8ff] text-[#12408f]"
                        }`}
                      >
                        {typing.speaker}
                      </span>
                      <span className="text-faint">듣는 중…</span>
                    </div>
                    <p className="mt-0.5 text-sub">
                      {typing.text.slice(0, typed)}
                      <span className="rec-dot ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 bg-ink" />
                    </p>
                  </li>
                )}
              </ul>
              {rec === "rec" && !typing && lines.length > 0 && (
                <p className="mt-3 text-[13px] text-faint">
                  {scriptDone ? "준비된 대사가 끝났습니다. '감사 종료'를 눌러 정리를 확인하세요." : "감사관의 말을 기다리는 중…"}
                </p>
              )}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
