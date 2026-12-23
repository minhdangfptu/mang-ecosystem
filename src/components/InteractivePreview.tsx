"use client";

import { useState, useEffect, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Gamepad2,
  HelpCircle,
  Keyboard,
  Layers,
  RotateCcw,
  RotateCw,
  Timer,
  XCircle,
} from "lucide-react";
import {
  DEMO_FLASHCARDS,
  DEMO_MATCH_PAIRS,
  DEMO_QUIZ_QUESTIONS,
} from "@/data/demoData";

type DemoTab = "flashcard" | "quiz" | "write" | "match";

const EASE = [0.22, 1, 0.36, 1] as const;

interface MatchTile {
  uid: string;
  pairId: string;
  kind: "jp" | "vi";
  label: string;
  sub?: string;
}

export function InteractivePreview() {
  const [tab, setTab] = useState<DemoTab>("flashcard");

  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [ratings, setRatings] = useState<Record<string, "again" | "good">>({});

  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);

  const [typedAnswer, setTypedAnswer] = useState("");
  const [writeChecked, setWriteChecked] = useState<null | boolean>(null);
  const [writeHint, setWriteHint] = useState(false);

  const initialTiles = useMemo<MatchTile[]>(() => {
    const raw: MatchTile[] = DEMO_MATCH_PAIRS.flatMap((p) => [
      { uid: `${p.id}-jp`, pairId: p.id, kind: "jp" as const, label: p.jp, sub: p.reading },
      { uid: `${p.id}-vi`, pairId: p.id, kind: "vi" as const, label: p.vi },
    ]);
    return [raw[0], raw[3], raw[4], raw[1], raw[5], raw[2]];
  }, []);

  const [selectedTile, setSelectedTile] = useState<MatchTile | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongPair, setWrongPair] = useState<string[]>([]);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [matchStarted, setMatchStarted] = useState(false);

  const matchCompleted = matchedIds.length === DEMO_MATCH_PAIRS.length;

  useEffect(() => {
    if (tab !== "match" || !matchStarted || matchCompleted) return;
    const t = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [tab, matchStarted, matchCompleted]);

  const currentCard = DEMO_FLASHCARDS[cardIdx];
  const currentQuiz = DEMO_QUIZ_QUESTIONS[quizIdx];

  function handleCheckWrite(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = typedAnswer.trim().toLowerCase();
    if (!cleaned) return;
    const ok =
      cleaned === "せき" ||
      cleaned === "seki" ||
      cleaned === "席" ||
      cleaned.includes("chỗ ngồi") ||
      cleaned.includes("cho ngoi");
    setWriteChecked(ok);
  }

  function handleTileClick(tile: MatchTile) {
    if (matchedIds.includes(tile.pairId) || wrongPair.length > 0) return;
    if (!matchStarted) setMatchStarted(true);

    if (!selectedTile) {
      setSelectedTile(tile);
      return;
    }

    if (selectedTile.uid === tile.uid) {
      setSelectedTile(null);
      return;
    }

    if (selectedTile.pairId === tile.pairId && selectedTile.kind !== tile.kind) {
      setMatchedIds((prev) => [...prev, tile.pairId]);
      setSelectedTile(null);
    } else {
      setWrongPair([selectedTile.uid, tile.uid]);
      window.setTimeout(() => {
        setWrongPair([]);
        setSelectedTile(null);
      }, 450);
    }
  }

  function resetMatch() {
    setMatchedIds([]);
    setSelectedTile(null);
    setWrongPair([]);
    setElapsedSec(0);
    setMatchStarted(false);
  }

  return (
    <section
      id="hoc-thu"
      className="py-20 lg:py-28 bg-white dark:bg-[#111A2B] border-y border-slate-200/80 dark:border-[#263244]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: EASE }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E11D48] dark:text-[#F43F5E] mb-3">
            Trải nghiệm trực tiếp
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] dark:text-white">
            Học thử 4 chế độ ngay trên trình duyệt
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Lật thẻ, làm trắc nghiệm, tự gõ điền từ hoặc ghép nhanh Nhật–Việt để cảm
            nhận nhịp học mượt mà của MăngJP.
          </p>
        </motion.div>

        {/* Segmented mode tabs with smooth sliding pill */}
        <div className="flex justify-center mb-8">
          <div
            role="tablist"
            aria-label="Chế độ học thử"
            className="inline-flex flex-wrap justify-center gap-1 p-1.5 rounded-2xl bg-[#F2F5F9] dark:bg-[#0B1120] border border-slate-200 dark:border-[#263244]"
          >
            {[
              { id: "flashcard" as const, label: "Flashcard", icon: Layers },
              { id: "quiz" as const, label: "Trắc nghiệm", icon: HelpCircle },
              { id: "write" as const, label: "Điền từ", icon: Keyboard },
              { id: "match" as const, label: "Ghép thẻ", icon: Gamepad2 },
            ].map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(item.id)}
                  className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? "text-[#0F172A] dark:text-white"
                      : "text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="preview-active-tab"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-white dark:bg-[#131C2E] border border-slate-200 dark:border-[#263244]"
                    />
                  )}
                  <Icon
                    className={`relative z-10 w-4 h-4 ${
                      active ? "text-[#E11D48] dark:text-[#F43F5E]" : "text-slate-400"
                    }`}
                  />
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Flat Stage */}
        <div className="max-w-2xl mx-auto">
          <AnimatePresence mode="wait">
            {tab === "flashcard" && (
              <motion.div
                key="flashcard"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="rounded-3xl bg-[#FAFAFA] dark:bg-[#0B1120] border border-slate-200 dark:border-[#263244] p-5 sm:p-7"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#FFF1F2] dark:bg-[#4C0519] text-[#BE123C] dark:text-[#FDA4AF]">
                    {currentCard.type}
                  </span>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Thẻ {cardIdx + 1} / {DEMO_FLASHCARDS.length}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setFlipped((f) => !f)}
                  className="w-full min-h-[250px] rounded-2xl bg-white dark:bg-[#131C2E] border border-slate-200 dark:border-[#263244] hover:border-[#FDA4AF] dark:hover:border-[#F43F5E]/60 p-6 sm:p-8 flex flex-col justify-between text-left transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>{flipped ? "Mặt sau" : "Mặt trước"}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#E11D48] dark:text-[#FDA4AF]">
                      <RotateCw className="w-3.5 h-3.5" />
                      {flipped ? "Quay lại" : "Lật thẻ"}
                    </span>
                  </div>

                  {!flipped ? (
                    <div className="text-center my-4">
                      <div className="font-jp text-5xl sm:text-6xl font-bold text-[#0F172A] dark:text-white">
                        {currentCard.term}
                      </div>
                      <div className="font-jp text-sm text-slate-500 dark:text-slate-400 mt-3">
                        {currentCard.reading}
                      </div>
                    </div>
                  ) : (
                    <div className="my-2 flex flex-col gap-3">
                      <div className="flex items-baseline gap-2.5 flex-wrap">
                        <span className="text-2xl font-extrabold text-[#0F172A] dark:text-white">
                          {currentCard.meaning}
                        </span>
                        <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-[#1E293B] text-slate-600 dark:text-slate-300">
                          {currentCard.hanViet}
                        </span>
                      </div>
                      <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#0B1120] border border-slate-200/70 dark:border-[#263244] p-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {currentCard.note}
                      </div>
                      <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                        <span className="font-jp font-semibold text-[#0F172A] dark:text-white">
                          {currentCard.exampleJp}
                        </span>{" "}
                        — {currentCard.exampleVi}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-2 text-[11px] text-slate-400 border-t border-slate-100 dark:border-[#263244]">
                    <span>Nhấn vào thẻ để lật</span>
                    {ratings[currentCard.id] && (
                      <span
                        className={`font-bold ${
                          ratings[currentCard.id] === "good"
                            ? "text-[#065F46] dark:text-[#6EE7B7]"
                            : "text-[#BE123C] dark:text-[#FDA4AF]"
                        }`}
                      >
                        {ratings[currentCard.id] === "good"
                          ? "Đã đánh dấu: Đã nhớ"
                          : "Đã đánh dấu: Chưa nhớ"}
                      </span>
                    )}
                  </div>
                </button>

                <div className="flex flex-wrap items-center justify-between gap-3 mt-5">
                  <div className="flex items-center gap-2">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => {
                        setRatings((r) => ({ ...r, [currentCard.id]: "again" }));
                        setFlipped(false);
                        setCardIdx((i) => (i + 1) % DEMO_FLASHCARDS.length);
                      }}
                      className="rounded-xl px-4 py-2.5 text-xs font-bold bg-[#FFF1F2] dark:bg-[#4C0519]/80 text-[#BE123C] dark:text-[#FDA4AF] border border-[#FECDD3] dark:border-[#9F1239] hover:bg-[#FFE4E6] dark:hover:bg-[#4C0519] transition-colors cursor-pointer"
                    >
                      Chưa nhớ · 10 phút
                    </motion.button>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => {
                        setRatings((r) => ({ ...r, [currentCard.id]: "good" }));
                        setFlipped(false);
                        setCardIdx((i) => (i + 1) % DEMO_FLASHCARDS.length);
                      }}
                      className="rounded-xl px-4 py-2.5 text-xs font-bold bg-[#ECFDF5] dark:bg-[#064E3B]/80 text-[#065F46] dark:text-[#6EE7B7] border border-[#A7F3D0] dark:border-[#047857] hover:bg-[#D1FAE5] dark:hover:bg-[#064E3B] transition-colors cursor-pointer"
                    >
                      Đã nhớ · 3 ngày
                    </motion.button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Thẻ trước"
                      onClick={() => {
                        setFlipped(false);
                        setCardIdx(
                          (i) => (i - 1 + DEMO_FLASHCARDS.length) % DEMO_FLASHCARDS.length
                        );
                      }}
                      className="w-9 h-9 rounded-xl bg-white dark:bg-[#131C2E] border border-slate-200 dark:border-[#263244] flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#1E293B] cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Thẻ tiếp"
                      onClick={() => {
                        setFlipped(false);
                        setCardIdx((i) => (i + 1) % DEMO_FLASHCARDS.length);
                      }}
                      className="w-9 h-9 rounded-xl bg-white dark:bg-[#131C2E] border border-slate-200 dark:border-[#263244] flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#1E293B] cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {tab === "quiz" && (
              <motion.div
                key="quiz"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="rounded-3xl bg-[#FAFAFA] dark:bg-[#0B1120] border border-slate-200 dark:border-[#263244] p-5 sm:p-7"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-200/70 dark:bg-[#1E293B] text-slate-700 dark:text-slate-200">
                    Trắc nghiệm 4 đáp án
                  </span>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Câu {quizIdx + 1} / {DEMO_QUIZ_QUESTIONS.length}
                  </span>
                </div>

                <div className="rounded-2xl bg-white dark:bg-[#131C2E] border border-slate-200 dark:border-[#263244] p-6 text-center mb-5">
                  <div className="text-xs text-slate-500 dark:text-slate-400 mb-2">
                    {currentQuiz.prompt}
                  </div>
                  <div className="font-jp text-4xl sm:text-5xl font-bold text-[#0F172A] dark:text-white">
                    {currentQuiz.term}
                  </div>
                  <div className="font-jp text-sm text-slate-500 dark:text-slate-400 mt-1.5">
                    {currentQuiz.reading}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentQuiz.options.map((opt, idx) => {
                    const isPicked = selectedOpt === idx;
                    const isCorrect = idx === currentQuiz.correctIndex;
                    let style =
                      "bg-white dark:bg-[#131C2E] border-slate-200 dark:border-[#263244] text-[#0F172A] dark:text-white hover:border-[#FDA4AF] dark:hover:border-[#F43F5E]/60";
                    if (selectedOpt !== null) {
                      if (isCorrect) {
                        style =
                          "bg-[#ECFDF5] dark:bg-[#064E3B]/80 border-[#10B981] text-[#065F46] dark:text-[#6EE7B7]";
                      } else if (isPicked) {
                        style =
                          "bg-[#FFF1F2] dark:bg-[#4C0519]/80 border-[#E11D48] text-[#BE123C] dark:text-[#FDA4AF]";
                      } else {
                        style =
                          "bg-white/60 dark:bg-[#131C2E]/50 border-slate-200 dark:border-[#263244] text-slate-400";
                      }
                    }

                    return (
                      <motion.button
                        key={opt}
                        type="button"
                        whileTap={{ scale: 0.97 }}
                        disabled={selectedOpt !== null}
                        onClick={() => setSelectedOpt(idx)}
                        className={`rounded-xl border px-4 py-3.5 text-left text-sm font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer disabled:cursor-default ${style}`}
                      >
                        <span>
                          <span className="text-xs opacity-60 mr-2">{idx + 1}.</span>
                          {opt}
                        </span>
                        {selectedOpt !== null && isCorrect && (
                          <CheckCircle2 className="w-4 h-4 shrink-0 text-[#10B981]" />
                        )}
                        {selectedOpt !== null && isPicked && !isCorrect && (
                          <XCircle className="w-4 h-4 shrink-0 text-[#E11D48]" />
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                {selectedOpt !== null && (
                  <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-white dark:bg-[#131C2E] border border-slate-200 dark:border-[#263244] p-4">
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      <strong className="text-[#0F172A] dark:text-white">Giải thích: </strong>
                      {currentQuiz.explanation}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedOpt(null);
                        setQuizIdx((i) => (i + 1) % DEMO_QUIZ_QUESTIONS.length);
                      }}
                      className="shrink-0 rounded-xl bg-[#0F172A] dark:bg-[#F43F5E] hover:bg-slate-800 dark:hover:bg-[#E11D48] text-white text-xs font-semibold px-4 py-2.5 cursor-pointer"
                    >
                      Câu tiếp theo
                    </button>
                  </div>
                )}
              </motion.div>
            )}

            {tab === "write" && (
              <motion.div
                key="write"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="rounded-3xl bg-[#FAFAFA] dark:bg-[#0B1120] border border-slate-200 dark:border-[#263244] p-5 sm:p-7"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#FFF1F2] dark:bg-[#4C0519] text-[#BE123C] dark:text-[#FDA4AF]">
                    Tự điền cách đọc / nghĩa
                  </span>
                  <button
                    type="button"
                    onClick={() => setWriteHint((h) => !h)}
                    className="text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-[#E11D48] cursor-pointer"
                  >
                    {writeHint ? "Ẩn gợi ý" : "Xem gợi ý"}
                  </button>
                </div>

                <div className="rounded-2xl bg-white dark:bg-[#131C2E] border border-slate-200 dark:border-[#263244] p-6 text-center mb-4">
                  <div className="text-xs text-slate-500 dark:text-slate-400 mb-2">
                    Nhập cách đọc (せき / seki) hoặc nghĩa tiếng Việt:
                  </div>
                  <div className="font-jp text-6xl font-bold text-[#0F172A] dark:text-white">
                    席
                  </div>
                  {writeHint && (
                    <div className="mt-3 text-xs font-medium text-[#BE123C] dark:text-[#FDA4AF]">
                      Gợi ý: Hán Việt là TỊCH · bắt đầu bằng &quot;s...&quot; hoặc &quot;chỗ...&quot;
                    </div>
                  )}
                </div>

                <form onSubmit={handleCheckWrite} className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="text"
                    value={typedAnswer}
                    onChange={(e) => {
                      setTypedAnswer(e.target.value);
                      setWriteChecked(null);
                    }}
                    placeholder="Gõ đáp án (vd: seki hoặc chỗ ngồi)..."
                    className="flex-1 rounded-xl border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#131C2E] px-4 py-3 text-sm text-[#0F172A] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#E11D48]"
                  />
                  <motion.button
                    type="submit"
                    whileTap={{ scale: 0.97 }}
                    className="rounded-xl bg-[#E11D48] hover:bg-[#BE123C] dark:bg-[#F43F5E] text-white text-sm font-semibold px-5 py-3 cursor-pointer"
                  >
                    Kiểm tra
                  </motion.button>
                </form>

                {writeChecked !== null && (
                  <div
                    className={`mt-4 rounded-xl border px-4 py-3 text-xs sm:text-sm font-semibold flex items-center gap-2 ${
                      writeChecked
                        ? "bg-[#ECFDF5] dark:bg-[#064E3B]/70 border-[#A7F3D0] dark:border-[#047857] text-[#065F46] dark:text-[#6EE7B7]"
                        : "bg-[#FFF1F2] dark:bg-[#4C0519]/70 border-[#FECDD3] dark:border-[#9F1239] text-[#BE123C] dark:text-[#FDA4AF]"
                    }`}
                  >
                    {writeChecked ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>Chính xác! 席 (せき) có nghĩa là &quot;Chỗ ngồi, ghế ngồi&quot;.</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 shrink-0" />
                        <span>Chưa đúng rồi — thử gõ &quot;seki&quot;, &quot;せき&quot; hoặc &quot;chỗ ngồi&quot; nhé!</span>
                      </>
                    )}
                  </div>
                )}
              </motion.div>
            )}

            {tab === "match" && (
              <motion.div
                key="match"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="rounded-3xl bg-[#FAFAFA] dark:bg-[#0B1120] border border-slate-200 dark:border-[#263244] p-5 sm:p-7"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-white dark:bg-[#131C2E] border border-slate-200 dark:border-[#263244] text-[#0F172A] dark:text-white">
                    <Timer className="w-3.5 h-3.5 text-[#E11D48] dark:text-[#F43F5E]" />
                    {elapsedSec}s
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Đã ghép {matchedIds.length} / {DEMO_MATCH_PAIRS.length}
                    </span>
                    <button
                      type="button"
                      onClick={resetMatch}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#E11D48] dark:hover:text-[#FDA4AF] cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Chơi lại
                    </button>
                  </div>
                </div>

                {matchCompleted ? (
                  <div className="rounded-2xl bg-[#ECFDF5] dark:bg-[#064E3B]/70 border border-[#A7F3D0] dark:border-[#047857] p-8 text-center">
                    <CheckCircle2 className="w-10 h-10 text-[#10B981] dark:text-[#6EE7B7] mx-auto mb-3" />
                    <div className="text-xl font-extrabold text-[#065F46] dark:text-[#6EE7B7]">
                      Hoàn thành trong {elapsedSec} giây!
                    </div>
                    <p className="text-sm text-[#065F46]/80 dark:text-emerald-200/80 mt-1.5">
                      Trên ứng dụng MăngJP còn có bảng kỷ lục và chế độ ghép 6 cặp tốc
                      độ cao.
                    </p>
                    <button
                      type="button"
                      onClick={resetMatch}
                      className="mt-5 rounded-xl bg-[#065F46] dark:bg-[#10B981] text-white dark:text-[#042F2E] text-xs font-bold px-5 py-2.5 cursor-pointer"
                    >
                      Thử phá kỷ lục
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {initialTiles.map((tile) => {
                      const isMatched = matchedIds.includes(tile.pairId);
                      const isSelected = selectedTile?.uid === tile.uid;
                      const isWrong = wrongPair.includes(tile.uid);

                      let cls =
                        "bg-white dark:bg-[#131C2E] border-slate-200 dark:border-[#263244] text-[#0F172A] dark:text-white hover:border-[#FDA4AF] dark:hover:border-[#F43F5E]/60";
                      if (isMatched) {
                        cls =
                          "bg-[#ECFDF5] dark:bg-[#064E3B]/70 border-[#A7F3D0] dark:border-[#047857] text-[#065F46] dark:text-[#6EE7B7] opacity-55 scale-[0.98]";
                      } else if (isWrong) {
                        cls =
                          "bg-[#FFF1F2] dark:bg-[#4C0519] border-[#E11D48] text-[#BE123C] dark:text-[#FDA4AF]";
                      } else if (isSelected) {
                        cls =
                          "bg-[#FFF1F2] dark:bg-[#4C0519]/80 border-[#E11D48] text-[#BE123C] dark:text-[#FDA4AF]";
                      }

                      return (
                        <motion.button
                          key={tile.uid}
                          type="button"
                          whileTap={{ scale: 0.96 }}
                          disabled={isMatched}
                          onClick={() => handleTileClick(tile)}
                          className={`rounded-2xl border p-4 min-h-[86px] flex flex-col items-center justify-center text-center transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                        >
                          <span
                            className={
                              tile.kind === "jp"
                                ? "font-jp text-2xl font-bold"
                                : "text-sm font-bold"
                            }
                          >
                            {tile.label}
                          </span>
                          {tile.sub && (
                            <span className="font-jp text-[11px] opacity-65 mt-0.5">
                              {tile.sub}
                            </span>
                          )}
                        </motion.button>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
