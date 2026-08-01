"use client";

import { useState } from "react";
import questions from "./questions.json";

type Question = {
  id: number;
  question: string;
  tip: string;
  category: string;
};

const CATEGORY_LABELS: Record<string, string> = {
  "transition-story": "Your Story",
  strengths: "Strengths",
  leadership: "Leadership",
  failure: "Resilience",
  motivation: "Motivation",
  "culture-fit": "Culture Fit",
};

export default function Home() {
  const [current, setCurrent] = useState<Question | null>(null);
  const [show, setShow] = useState(false);
  const [flyKey, setFlyKey] = useState(0);

  function nextQuestion() {
    const pool = questions as Question[];
    let pick = pool[Math.floor(Math.random() * pool.length)];
    if (pool.length > 1 && current) {
      while (pick.id === current.id) {
        pick = pool[Math.floor(Math.random() * pool.length)];
      }
    }
    setShow(false);
    setCurrent(pick);
    setFlyKey((k) => k + 1);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setShow(true));
    });
  }

  return (
    <div className="min-h-screen w-full bg-[#FAF7F2] flex flex-col items-center justify-center px-6 py-16 text-[#3E4A3B]">
      <div className="max-w-2xl w-full flex flex-col items-center text-center gap-4">
        <span className="uppercase tracking-[0.25em] text-xs font-semibold text-[#B98A93]">
          Tech &middot; Sales &middot; Interview Prep
        </span>
        <h1 className="text-5xl sm:text-6xl font-semibold tracking-tight leading-tight text-[#4A5A46]">
          Hi Simran — let&apos;s practice.
        </h1>
        <p className="text-lg sm:text-xl text-[#3E4A3B]/70 max-w-xl">
          15 questions, just for tech sales roles. Click the button when you&apos;re
          ready.
        </p>

        <button
          onClick={nextQuestion}
          className="mt-6 rounded-full bg-[#9CB394] text-white font-semibold text-lg sm:text-xl px-10 py-4 shadow-[0_0_0_4px_rgba(156,179,148,0.2)] hover:bg-[#8AA382] hover:scale-105 active:scale-95 transition-all duration-150"
        >
          Give me a question
        </button>

        {current && (
          <div
            className={`mt-10 w-full rounded-2xl bg-[#FFFDFA] border border-[#EAD9DC] text-[#3E4A3B] p-8 shadow-lg text-left transition-all duration-500 ease-out ${
              show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <span className="inline-block rounded-full bg-[#F5DEE0] text-[#9C6B72] text-xs font-semibold uppercase tracking-wide px-3 py-1 mb-4">
              {CATEGORY_LABELS[current.category] ?? current.category}
            </span>
            <p className="text-2xl font-semibold leading-snug mb-4 text-[#4A5A46]">
              {current.question}
            </p>
            <p className="text-base text-[#3E4A3B]/70 border-l-4 border-[#DCE5D5] pl-4">
              {current.tip}
            </p>
          </div>
        )}
      </div>

      {flyKey > 0 && <span key={flyKey} className="fly-icon">✨</span>}

      <a
        href="https://buildbeautifully.lovable.app/"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-2 right-3 z-50 text-[11px] opacity-70 hover:opacity-100 px-2 py-1 bg-white/40 backdrop-blur-sm rounded-md no-underline text-current transition-opacity"
      >
        Learn how to build sites and apps like this with{" "}
        <span className="underline">Build Beautifully</span>
      </a>
    </div>
  );
}
