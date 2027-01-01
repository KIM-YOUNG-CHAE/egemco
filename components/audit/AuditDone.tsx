"use client";

import { ArrowLeft, CheckCircle2, FileSpreadsheet, RotateCcw } from "lucide-react";
import { findLot, getProduct } from "@/data/audit";
import type { Session } from "./AuditStart";
import { clock, type AuditResult } from "./AuditWork";

interface Props {
  session: Session;
  result: AuditResult;
  notify: (m: string) => void;
  onResume: () => void;
  onRestart: () => void;
}

// 요약은 감사 도중이 아니라 끝난 뒤에 보여 줍니다: 무엇을 요청받았고 무엇을 보여 줬는지.
export default function AuditDone({ session, result, notify, onResume, onRestart }: Props) {
  const lot = findLot(session.lotKey);
  const product = getProduct(lot.productId);
  const shown = result.reqs.filter((r) => r.status === "shown");
  const missed = result.reqs.filter((r) => r.status === "wait");

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-[860px] px-6 py-10">
        <h1 className="text-[26px] font-bold tracking-tight">감사 정리</h1>
        <p className="text-sub">
          {product.name} · 로트 {lot.lot} · 받아 적은 시간 {clock(result.elapsed)}
        </p>

        <div className="mt-5 grid grid-cols-3 gap-3">
          {[
            ["받은 요청", result.reqs.length, "text-ink"],
            ["보여 준 기록", shown.length, "text-[#176b4a]"],
            ["아직 못 보여 준 요청", missed.length, missed.length ? "text-[#b3261e]" : "text-ink"],
          ].map(([label, value, color]) => (
            <div key={label as string} className="rounded-2xl border border-line bg-white px-5 py-4">
              <div className="text-[13px] text-sub">{label}</div>
              <div className={`text-[30px] font-bold tabular-nums ${color}`}>{value}건</div>
            </div>
          ))}
        </div>

        {missed.length > 0 && (
          <div className="mt-4 rounded-xl border border-[#f3b4af] bg-[#fff1f0] px-4 py-3 text-[14px]">
            <b>아직 보여 주지 않은 요청이 있습니다: </b>
            {missed.map((m) => m.label).join(", ")}
            <button onClick={onResume} className="ml-2 font-bold text-[#b3261e] underline">
              돌아가서 보여 주기
            </button>
          </div>
        )}

        <div className="mt-5 overflow-hidden rounded-2xl border border-line bg-white">
          <table className="w-full text-left text-[14px]">
            <thead className="bg-canvas text-[13px] text-sub">
              <tr>
                <th className="whitespace-nowrap px-4 py-2 font-semibold">요청 시각</th>
                <th className="px-4 py-2 font-semibold">요청한 기록</th>
                <th className="px-4 py-2 font-semibold">감사관이 한 말</th>
                <th className="px-4 py-2 font-semibold">보여 주기까지</th>
              </tr>
            </thead>
            <tbody>
              {result.reqs.map((r) => (
                <tr key={r.id} className="border-t border-line align-top">
                  <td className="px-4 py-2 tabular-nums">{clock(r.at)}</td>
                  <td className="whitespace-nowrap px-4 py-2 font-semibold">{r.label}</td>
                  <td className="px-4 py-2 text-sub">{r.quote}</td>
                  <td className="whitespace-nowrap px-4 py-2">
                    {r.status === "shown" ? (
                      <span className="flex items-center gap-1 font-semibold text-[#176b4a]">
                        <CheckCircle2 size={15} />
                        {Math.max(0, (r.shownAt ?? r.at) - r.at)}초
                      </span>
                    ) : (
                      <span className="font-semibold text-[#b3261e]">보여 주지 않음</span>
                    )}
                  </td>
                </tr>
              ))}
              {result.reqs.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-6 text-center text-sub">
                    받아 적은 요청이 없습니다.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            onClick={() =>
              notify(
                `예시 화면입니다. 실제로는 「${product.name}_${lot.lot}_감사정리.xlsx」 파일로 요청 내역과 받아 적은 내용이 내려받아집니다.`,
              )
            }
            className="flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 font-semibold text-white"
          >
            <FileSpreadsheet size={17} />
            감사 정리 엑셀로 받기
          </button>
          <button
            onClick={onResume}
            className="flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 font-semibold hover:bg-canvas"
          >
            <ArrowLeft size={17} />
            기록 화면으로 돌아가기
          </button>
          <button
            onClick={onRestart}
            className="flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 font-semibold hover:bg-canvas"
          >
            <RotateCcw size={17} />
            다른 로트로 새로 시작
          </button>
        </div>
      </div>
    </div>
  );
}
