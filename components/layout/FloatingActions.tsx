"use client";

import { useState, useRef, useEffect } from "react";

const WA_LINK = "https://wa.me/923238489843";

const WA_ICON = (
  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" aria-hidden>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const AI_ICON = (
  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-current stroke-2" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
  </svg>
);

const CLOSE_ICON = (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current stroke-2" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const SEND_ICON = (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current stroke-2" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
  </svg>
);

export default function FloatingActions() {
  const [aiOpen, setAiOpen] = useState(false);
  const [input, setInput] = useState("");
  const widgetRef = useRef<HTMLDivElement>(null);

  /* Close widget on outside click */
  useEffect(() => {
    if (!aiOpen) return;
    function handleClick(e: MouseEvent) {
      if (widgetRef.current && !widgetRef.current.contains(e.target as Node)) {
        setAiOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [aiOpen]);

  return (
    <div className="fixed bottom-6 right-5 z-50 flex flex-col items-end gap-3" ref={widgetRef}>

      {/* ── AI Chat Widget ───────────────────────────────────────── */}
      <div
        className={`w-[22rem] max-w-[calc(100vw-2.5rem)] bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden transition-all duration-300 origin-bottom-right ${
          aiOpen
            ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
            : "opacity-0 scale-95 translate-y-4 pointer-events-none"
        }`}
        aria-hidden={!aiOpen}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-[#111749] to-[#1e2a6e]">
          <div className="flex items-center gap-2.5">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/15 text-white">
              {AI_ICON}
            </span>
            <div>
              <p className="text-white text-sm font-semibold leading-none">AI Assistant</p>
              <p className="text-white/55 text-[11px] mt-0.5">GlobeTrek Consultants</p>
            </div>
          </div>
          <button
            onClick={() => setAiOpen(false)}
            className="text-white/60 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10"
            aria-label="Close AI Assistant"
          >
            {CLOSE_ICON}
          </button>
        </div>

        {/* Messages area */}
        <div className="h-64 overflow-y-auto px-4 py-4 space-y-3 bg-gray-50/60">
          {/* Welcome bubble */}
          <div className="flex gap-2.5 items-start">
            <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[#111749] flex items-center justify-center text-white text-xs">
              AI
            </span>
            <div className="bg-white rounded-2xl rounded-tl-sm px-3.5 py-2.5 shadow-sm border border-gray-100 max-w-[85%]">
              <p className="text-[13px] text-gray-700 leading-relaxed">
                Hi! I&apos;m the GlobeTrek AI Assistant. I can help you find the right university, program, or destination. 🎓
              </p>
              <p className="text-[11px] text-gray-400 mt-1.5 font-medium">Coming soon — stay tuned!</p>
            </div>
          </div>

          {/* Coming Soon badge */}
          <div className="flex justify-center pt-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 border border-amber-200 rounded-full text-[11px] font-semibold text-amber-700">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              AI features launching soon
            </span>
          </div>
        </div>

        {/* Input */}
        <div className="px-3 py-3 border-t border-gray-100 bg-white">
          <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2 border border-gray-200">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about programs, visas…"
              disabled
              className="flex-1 bg-transparent text-sm text-gray-400 placeholder:text-gray-400 outline-none cursor-not-allowed"
            />
            <button
              disabled
              className="text-gray-300 cursor-not-allowed p-1"
              aria-label="Send message"
            >
              {SEND_ICON}
            </button>
          </div>
          <p className="text-center text-[10px] text-gray-400 mt-2">
            AI responses are not yet enabled
          </p>
        </div>
      </div>

      {/* ── Action Buttons Row ──────────────────────────────────── */}
      <div className="flex items-center gap-3">

        {/* WhatsApp */}
        <a
          href={WA_LINK}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20b858] text-white shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
        >
          {WA_ICON}
          {/* Tooltip */}
          <span className="absolute bottom-full mb-2 whitespace-nowrap bg-gray-900/90 text-white text-xs font-medium px-2.5 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            WhatsApp
          </span>
        </a>

        {/* AI Assistant toggle */}
        <button
          onClick={() => setAiOpen((v) => !v)}
          aria-label={aiOpen ? "Close AI Assistant" : "Open AI Assistant"}
          className={`group relative flex items-center justify-center w-14 h-14 rounded-full text-white shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5 active:scale-95 ${
            aiOpen
              ? "bg-[#1e2a6e] hover:bg-[#111749]"
              : "bg-[#111749] hover:bg-[#1e2a6e]"
          }`}
        >
          {aiOpen ? CLOSE_ICON : AI_ICON}
          {/* Tooltip */}
          <span className="absolute bottom-full mb-2 whitespace-nowrap bg-gray-900/90 text-white text-xs font-medium px-2.5 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            AI Assistant
          </span>
        </button>
      </div>
    </div>
  );
}
