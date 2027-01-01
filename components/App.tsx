"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Sidebar from "./Sidebar";
import ChatHome from "./ChatHome";
import MeetingView from "./MeetingView";
import AuditView from "./audit/AuditView";

export type View = "chat" | "meeting" | "audit";

export default function App() {
  const [view, setView] = useState<View>("chat");
  const [collapsed, setCollapsed] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const notify = useCallback((message: string) => {
    setToast(message);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 4200);
  }, []);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  return (
    <div className="flex h-full min-w-[1180px] overflow-hidden">
      <Sidebar
        view={view}
        onView={setView}
        collapsed={collapsed}
        onToggle={() => setCollapsed((c) => !c)}
        notify={notify}
      />
      <main className="relative min-w-0 flex-1">
        <div className={view === "chat" ? "h-full" : "hidden"}>
          <ChatHome onOpenAudit={() => setView("audit")} notify={notify} />
        </div>
        <div className={view === "meeting" ? "h-full" : "hidden"}>
          <MeetingView notify={notify} />
        </div>
        {/* 받아 적기가 진행 중일 때 다른 탭에 다녀와도 끊기지 않도록 화면을 숨기기만 합니다. */}
        <div className={view === "audit" ? "h-full" : "hidden"}>
          <AuditView notify={notify} onWorkspace={setCollapsed} />
        </div>
      </main>

      {toast && (
        <div
          role="status"
          className="pop-in fixed bottom-6 left-1/2 z-50 max-w-[560px] -translate-x-1/2 rounded-xl bg-ink px-5 py-3 text-sm text-white shadow-xl"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
