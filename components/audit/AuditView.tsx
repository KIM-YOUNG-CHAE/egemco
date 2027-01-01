"use client";

import { useState } from "react";
import AuditDone from "./AuditDone";
import AuditStart, { type Session } from "./AuditStart";
import AuditWork, { type AuditResult } from "./AuditWork";

interface Props {
  notify: (m: string) => void;
  /** 기록 화면에서는 자리를 넓게 쓰도록 왼쪽 메뉴를 접습니다. */
  onWorkspace: (collapsed: boolean) => void;
}

export default function AuditView({ notify, onWorkspace }: Props) {
  const [session, setSession] = useState<Session | null>(null);
  const [result, setResult] = useState<AuditResult | null>(null);

  const restart = () => {
    setSession(null);
    setResult(null);
    onWorkspace(false);
  };

  return (
    <>
      {!session && (
        <AuditStart
          onStart={(s) => {
            setSession(s);
            onWorkspace(true);
          }}
        />
      )}
      {session && (
        // 정리 화면을 보는 동안에도 기록 화면의 상태(요청 목록 등)를 그대로 둡니다.
        <div className={result ? "hidden" : "h-full"}>
          <AuditWork
            key={session.lotKey}
            session={session}
            notify={notify}
            onBack={restart}
            onEnd={setResult}
          />
        </div>
      )}
      {session && result && (
        <AuditDone
          session={session}
          result={result}
          notify={notify}
          onResume={() => setResult(null)}
          onRestart={restart}
        />
      )}
    </>
  );
}
