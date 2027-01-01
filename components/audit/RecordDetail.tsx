"use client";

import { AlertTriangle, ArrowRight, CheckCircle2, Eye, HelpCircle, Info, Star } from "lucide-react";
import type { AuditRecord } from "@/data/audit";

const KIND_STYLE: Record<AuditRecord["kind"], string> = {
  "제조 기록": "bg-[#e6effc] text-[#1c4f96]",
  "품질 기록": "bg-[#e5f5ee] text-[#176b4a]",
  "조치 기록": "bg-[#fff0df] text-[#8a4a0c]",
  실적: "bg-[#eeeef3] text-[#4a4d5a]",
};

export function KindTag({ kind }: { kind: AuditRecord["kind"] }) {
  return (
    <span className={`shrink-0 rounded px-1.5 py-0.5 text-[11px] font-semibold ${KIND_STYLE[kind]}`}>{kind}</span>
  );
}

function cellTone(value: string) {
  if (/^(적합|일치|완료|동일)$/.test(value)) return "text-[#176b4a] font-semibold";
  if (/정정|허용 범위/.test(value)) return "text-[#8a4a0c] font-semibold";
  return "";
}

const isNumeric = (v: string) => /^-?[\d,.]+(\s?(kg|개|장|%|℃))?$/.test(v.trim());
/* 짧은 값은 한 줄로 둔다. 숫자가 없는 긴 이름(원료명 등)은 자리가 모자랄 때 줄을 바꿔 표가 잘리지 않게 한다. */
const keepOneLine = (v: string) => v.length <= 18 && (v.length <= 12 || /\d/.test(v));

interface Props {
  record: AuditRecord;
  chain?: { raw: number; bulkLot: string; lot: string };
}

export default function RecordDetail({ record, chain }: Props) {
  return (
    <article className="mx-auto max-w-[980px] px-6 py-6">
      <header className="flex flex-wrap items-center gap-2">
        <h2 className="text-[22px] font-bold tracking-tight">{record.title}</h2>
        <KindTag kind={record.kind} />
        {record.top && (
          <span className="flex items-center gap-1 rounded bg-[#fff3d6] px-1.5 py-0.5 text-[12px] font-semibold text-[#7a5200]">
            <Star size={12} fill="currentColor" />
            감사관이 가장 많이 보는 기록
          </span>
        )}
      </header>

      {/* 개선 3: 용어와 보는 이유를 기록 바로 위에 붙여, 쓰면서 알게 합니다. */}
      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-line bg-white px-4 py-3">
          <div className="flex items-center gap-1.5 text-[13px] font-bold text-sub">
            <HelpCircle size={15} />이 기록은 무엇인가요
          </div>
          <p className="mt-1 text-[14px] leading-relaxed">{record.plain}</p>
        </div>
        <div className="rounded-xl border border-brand/25 bg-brand-soft px-4 py-3">
          <div className="flex items-center gap-1.5 text-[13px] font-bold text-brand">
            <Eye size={15} />
            감사관은 여기서 무엇을 보나요
          </div>
          <p className="mt-1 text-[14px] leading-relaxed">{record.why}</p>
        </div>
      </div>

      {chain && (
        <div className="mt-4 rounded-xl border border-line bg-white px-4 py-4">
          <div className="text-[13px] font-bold text-sub">로트 번호가 이어지는 길</div>
          <div className="mt-2 flex items-center gap-3">
            {[
              { t: "원료", s: `원료 로트 ${chain.raw}종`, d: "들어올 때 번호가 붙습니다" },
              { t: "벌크", s: chain.bulkLot, d: "원료를 섞어 만든 내용물" },
              { t: "완제품", s: chain.lot, d: "용기에 담아 포장한 제품" },
            ].map((b, i) => (
              <div key={b.t} className="flex flex-1 items-center gap-3">
                {i > 0 && <ArrowRight size={18} className="shrink-0 text-faint" />}
                <div className="flex-1 rounded-lg bg-canvas px-3 py-2">
                  <div className="text-[12px] text-faint">{b.t}</div>
                  <div className="font-bold tabular-nums">{b.s}</div>
                  <div className="text-[12px] text-sub">{b.d}</div>
                </div>
              </div>
            ))}
            <span className="flex shrink-0 items-center gap-1 rounded-lg bg-[#e5f5ee] px-2.5 py-1.5 text-[13px] font-semibold text-[#176b4a]">
              <CheckCircle2 size={15} />
              끊김 없음
            </span>
          </div>
        </div>
      )}

      {record.callouts?.map((c) => (
        <div
          key={c.text}
          className={`mt-3 flex gap-2.5 rounded-xl border px-4 py-3 text-[14px] leading-relaxed ${
            c.tone === "warn"
              ? "border-[#f0c36a] bg-[#fff8e6]"
              : c.tone === "ok"
                ? "border-[#9ed6bd] bg-[#eefaf4]"
                : "border-line bg-white"
          }`}
        >
          {c.tone === "warn" ? (
            <AlertTriangle size={17} className="mt-0.5 shrink-0 text-[#b26a00]" />
          ) : c.tone === "ok" ? (
            <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#176b4a]" />
          ) : (
            <Info size={17} className="mt-0.5 shrink-0 text-sub" />
          )}
          <span>
            {c.tone === "warn" && <b>미리 알아 둘 점 · </b>}
            {c.text}
          </span>
        </div>
      ))}

      <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-[14px]">
        {record.meta.map(([k, v]) => (
          <div key={k} className="flex gap-1.5">
            <dt className="text-faint">{k}</dt>
            <dd className="font-semibold tabular-nums">{v}</dd>
          </div>
        ))}
      </dl>

      {record.empty && (
        <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-[#9ed6bd] bg-[#eefaf4] px-4 py-4">
          <CheckCircle2 size={20} className="shrink-0 text-[#176b4a]" />
          <div>
            <div className="font-bold">{record.empty}</div>
            <div className="text-[14px] text-sub">
              감사관에게 &ldquo;해당 사항 없습니다&rdquo;라고 답하고 이 화면을 보여 주면 됩니다.
            </div>
          </div>
        </div>
      )}

      {record.tables.map((t, ti) => (
        <section key={ti} className="mt-4">
          {t.title && <h3 className="mb-1.5 text-[14px] font-bold">{t.title}</h3>}
          <div className="overflow-x-auto rounded-xl border border-line bg-white">
            <table className="w-full text-left text-[14px]">
              <thead className="bg-canvas text-[13px] text-sub">
                <tr>
                  {t.columns.map((c) => (
                    <th key={c} className="whitespace-nowrap px-4 py-2 font-semibold">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {t.rows.map((r, ri) => (
                  <tr key={ri} className="border-t border-line">
                    {r.map((v, ci) => (
                      <td
                        key={ci}
                        className={`px-4 py-2 align-top ${isNumeric(v) ? "tabular-nums" : ""} ${keepOneLine(v) ? "whitespace-nowrap" : ""} ${cellTone(v)}`}
                      >
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </article>
  );
}
