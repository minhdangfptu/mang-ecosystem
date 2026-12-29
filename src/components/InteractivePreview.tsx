"use client";

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  FileText,
  Gamepad2,
  HelpCircle,
  Layers,
  PenTool,
  RotateCcw,
  RotateCw,
  Sparkles,
  Timer,
  XCircle,
} from "lucide-react";
import { WritingDemoCanvas } from "@/components/WritingDemoCanvas";
import {
  DEMO_FLASHCARDS,
  DEMO_MATCH_PAIRS,
  DEMO_QUIZ_QUESTIONS,
} from "@/data/demoData";

const EASE = [0.22, 1, 0.36, 1] as const;

interface MatchTile {
  uid: string;
  pairId: string;
  kind: "jp" | "vi";
  label: string;
  sub?: string;
}

const NOTE_SAMPLES = [
  {
    id: "kanji",
    label: "Ảnh slide Kanji",
    raw: "席（セキ / せき）\nBỘ: 广 NGHIỄM, 廿 NHẬP, 巾 CÂN\nMẸO: Dưới mái nhà có 20 cái ghế trải vải.\n出席（しゅっせき）: tham dự",
    cleaned:
      "• Chữ Kanji: 席 (TỊCH) — Đọc: セキ / せき\n• Nghĩa: Chỗ ngồi, ghế ngồi\n• Bộ thủ: 广 NGHIỄM · 廿 NHẬP · 巾 CÂN\n• Mẹo nhớ: Dưới mái nhà 广 có 20 廿 cái ghế 席 trải vải 巾.\n• Từ ghép: 出席 (しゅっせき) — Tham dự, có mặt.",
  },
  {
    id: "grammar",
    label: "Ảnh vở ngữ pháp",
    raw: "Vて + もいいです (Xin phép)\nVD: ここに座ってもいいですか。\nTrả lời: はい、いいです / すみません、ちょっと…",
    cleaned:
      "• Mẫu câu: Động từ thể て + もいいです\n• Ý nghĩa: Được phép làm gì (~cũng được)\n• Ví dụ: ここに座ってもいいですか。\n  (Tôi ngồi ở đây có được không?)\n• Phản hồi lịch sự: はい、いいです (Vâng, được ạ) / すみません、ちょっと… (Xin lỗi, hơi bất tiện một chút…).",
  },
];

const DEFAULT_RAW_DECK = `駅 - えき - Nhà ga
予約 - よやく - Đặt trước
席 - せき - Chỗ ngồi
出席 - しゅっせき - Có mặt, tham dự`;

interface ParsedCard {
  term: string;
  reading: string;
  meaning: string;
}

function parseRawDeck(input: string): ParsedCard[] {
  return input
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const parts = line.split(/\s*[-–|]\s*/).map((p) => p.trim());
      if (parts.length >= 3) {
        return { term: parts[0], reading: parts[1], meaning: parts.slice(2).join(" - ") };
      }
      if (parts.length === 2) {
        return { term: parts[0], reading: "", meaning: parts[1] };
      }
      return { term: parts[0], reading: "", meaning: "Đang cập nhật nghĩa" };
    });
}

const JUMP_LINKS = [
  { href: "#demo-flashcard", label: "Flashcard", icon: Layers },
  { href: "#demo-match", label: "Ghép thẻ", icon: Gamepad2 },
  { href: "#demo-writing", label: "Tập viết", icon: PenTool },
  { href: "#demo-notes", label: "AI chép bài", icon: FileText },
  { href: "#demo-deck", label: "AI tạo bộ thẻ", icon: Sparkles },
  { href: "#demo-quiz", label: "Trắc nghiệm", icon: HelpCircle },
];

export function InteractivePreview() {
  // 1. Flashcard
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [ratings, setRatings] = useState<Record<string, "again" | "good">>({});

  // 2. Match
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
    if (!matchStarted || matchCompleted) return;
    const t = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [matchStarted, matchCompleted]);

  // 4. AI Notes OCR
  const [noteSampleIdx, setNoteSampleIdx] = useState(0);
  const [noteState, setNoteState] = useState<"idle" | "running" | "done">("done");
  const [copiedNote, setCopiedNote] = useState(false);

  // 5. AI Auto-Deck
  const [rawDeck, setRawDeck] = useState(DEFAULT_RAW_DECK);
  const [deckState, setDeckState] = useState<"idle" | "running" | "done">("done");
  const [parsedCards, setParsedCards] = useState<ParsedCard[]>(() =>
    parseRawDeck(DEFAULT_RAW_DECK)
  );

  // 6. Quiz
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);

  const currentCard = DEMO_FLASHCARDS[cardIdx];
  const currentQuiz = DEMO_QUIZ_QUESTIONS[quizIdx];
  const activeNoteSample = NOTE_SAMPLES[noteSampleIdx];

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

  function runNoteDemo() {
    setNoteState("running");
    setCopiedNote(false);
    window.setTimeout(() => setNoteState("done"), 550);
  }

  function copyCleanedNote() {
    navigator.clipboard?.writeText(activeNoteSample.cleaned).catch(() => {});
    setCopiedNote(true);
    window.setTimeout(() => setCopiedNote(false), 1600);
  }

  function runDeckDemo() {
    setDeckState("running");
    window.setTimeout(() => {
      setParsedCards(parseRawDeck(rawDeck));
      setDeckState("done");
    }, 450);
  }

  return (
    <div>
      {/* Quick jump navigation strip */}
      <div className="bg-white dark:bg-[#111A2B] border-b border-slate-200/80 dark:border-[#263244]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-2 overflow-x-auto">
          <span className="shrink-0 text-xs font-semibold text-slate-400 mr-1">
            Chuyển nhanh:
          </span>
          {JUMP_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.href}
                href={item.href}
                className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[#FAFAFA] dark:bg-[#0B1120] border border-slate-200 dark:border-[#263244] hover:border-[#E11D48] dark:hover:border-[#F43F5E] px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors"
              >
                <Icon className="w-3.5 h-3.5 text-[#E11D48] dark:text-[#F43F5E]" />
                <span>{item.label}</span>
              </a>
            );
          })}
        </div>
      </div>

      {/* SECTION 1: FLASHCARD */}
      <section
        id="demo-flashcard"
        className="scroll-mt-20 py-16 sm:py-20 bg-[#FAFAFA] dark:bg-[#0B1120]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: EASE }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E11D48] dark:text-[#F43F5E] mb-3">
              01 · Flashcard
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A] dark:text-white">
              Lật thẻ mượt, kèm bộ thủ &amp; mẹo nhớ
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Chạm vào thẻ để xem nghĩa, âm Hán Việt, câu ví dụ và đánh dấu mức độ
              thuộc bài để MăngJP tự nhắc ôn đúng lúc.
            </p>
          </motion.div>

          <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#131C2E] border border-slate-200 dark:border-[#263244] p-5 sm:p-7">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#FFF1F2] dark:bg-[#4C0519] text-[#BE123C] dark:text-[#FDA4AF]">
                {currentCard.type}
              </span>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Thẻ {cardIdx + 1} / {DEMO_FLASHCARDS.length}
              </span>
            </div>

            <div style={{ perspective: 1400 }} className="w-full">
              <motion.button
                type="button"
                onClick={() => setFlipped((f) => !f)}
                animate={{ rotateY: flipped ? 180 : 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformStyle: "preserve-3d" }}
                className="relative grid w-full min-h-[260px] text-left cursor-pointer focus:outline-none"
              >
                {/* FRONT FACE */}
                <div
                  style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
                  className="col-start-1 row-start-1 rounded-2xl bg-[#FAFAFA] dark:bg-[#0B1120] border border-slate-200 dark:border-[#263244] hover:border-[#FDA4AF] p-4 sm:p-8 flex flex-col justify-between transition-colors"
                >
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Mặt trước</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#E11D48] dark:text-[#FDA4AF]">
                      <RotateCw className="w-3.5 h-3.5" />
                      Lật thẻ
                    </span>
                  </div>

                  <div className="text-center my-4">
                    <div className="font-jp text-5xl sm:text-6xl font-bold text-[#0F172A] dark:text-white">
                      {currentCard.term}
                    </div>
                    <div className="font-jp text-sm text-slate-500 dark:text-slate-400 mt-3">
                      {currentCard.reading}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 text-[11px] text-slate-400 border-t border-slate-200/70 dark:border-[#263244]">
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
                </div>

                {/* BACK FACE */}
                <div
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                  className="col-start-1 row-start-1 rounded-2xl bg-[#FAFAFA] dark:bg-[#0B1120] border border-[#FDA4AF] dark:border-[#F43F5E]/70 p-4 sm:p-8 flex flex-col justify-between transition-colors"
                >
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="font-semibold text-[#E11D48] dark:text-[#FDA4AF]">
                      Mặt sau
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#E11D48] dark:text-[#FDA4AF]">
                      <RotateCw className="w-3.5 h-3.5" />
                      Quay lại
                    </span>
                  </div>

                  <div className="my-2 flex flex-col gap-3">
                    <div className="flex items-baseline gap-2.5 flex-wrap">
                      <span className="text-2xl font-extrabold text-[#0F172A] dark:text-white">
                        {currentCard.meaning}
                      </span>
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-[#1E293B] text-slate-600 dark:text-slate-300">
                        {currentCard.hanViet}
                      </span>
                    </div>
                    <div className="rounded-xl bg-white dark:bg-[#131C2E] border border-slate-200/80 dark:border-[#263244] p-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {currentCard.note}
                    </div>
                    <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                      <span className="font-jp font-semibold text-[#0F172A] dark:text-white">
                        {currentCard.exampleJp}
                      </span>{" "}
                      — {currentCard.exampleVi}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 text-[11px] text-slate-400 border-t border-slate-200/70 dark:border-[#263244]">
                    <span>Nhấn vào thẻ để quay lại</span>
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
                </div>
              </motion.button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 mt-5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setRatings((r) => ({ ...r, [currentCard.id]: "again" }));
                    setFlipped(false);
                    setCardIdx((i) => (i + 1) % DEMO_FLASHCARDS.length);
                  }}
                  className="rounded-xl px-4 py-2.5 text-xs font-bold bg-[#FFF1F2] dark:bg-[#4C0519]/80 text-[#BE123C] dark:text-[#FDA4AF] border border-[#FECDD3] dark:border-[#9F1239] cursor-pointer"
                >
                  Chưa nhớ · 10 phút
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRatings((r) => ({ ...r, [currentCard.id]: "good" }));
                    setFlipped(false);
                    setCardIdx((i) => (i + 1) % DEMO_FLASHCARDS.length);
                  }}
                  className="rounded-xl px-4 py-2.5 text-xs font-bold bg-[#ECFDF5] dark:bg-[#064E3B]/80 text-[#065F46] dark:text-[#6EE7B7] border border-[#A7F3D0] dark:border-[#047857] cursor-pointer"
                >
                  Đã nhớ · 3 ngày
                </button>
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
                  className="w-9 h-9 rounded-xl bg-[#FAFAFA] dark:bg-[#0B1120] border border-slate-200 dark:border-[#263244] flex items-center justify-center text-slate-600 dark:text-slate-300 cursor-pointer"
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
                  className="w-9 h-9 rounded-xl bg-[#FAFAFA] dark:bg-[#0B1120] border border-slate-200 dark:border-[#263244] flex items-center justify-center text-slate-600 dark:text-slate-300 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: MATCH GAME */}
      <section
        id="demo-match"
        className="scroll-mt-20 py-16 sm:py-20 bg-white dark:bg-[#111A2B] border-y border-slate-200/80 dark:border-[#263244]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1 rounded-3xl bg-[#FAFAFA] dark:bg-[#0B1120] border border-slate-200 dark:border-[#263244] p-5 sm:p-7">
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
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#E11D48] cursor-pointer"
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
                  Trên app còn có bảng kỷ lục và chế độ ghép 6 cặp tốc độ cao.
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
                    "bg-white dark:bg-[#131C2E] border-slate-200 dark:border-[#263244] text-[#0F172A] dark:text-white hover:border-[#FDA4AF]";
                  if (isMatched) {
                    cls =
                      "bg-[#ECFDF5] dark:bg-[#064E3B]/70 border-[#A7F3D0] dark:border-[#047857] text-[#065F46] dark:text-[#6EE7B7] opacity-55";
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
                          tile.kind === "jp" ? "font-jp text-2xl font-bold" : "text-sm font-bold"
                        }
                      >
                        {tile.label}
                      </span>
                      {tile.sub && (
                        <span className="font-jp text-[11px] opacity-65 mt-0.5">{tile.sub}</span>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            )}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: EASE }}
            className="lg:col-span-5 order-1 lg:order-2"
          >
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E11D48] dark:text-[#F43F5E] mb-3">
              02 · Trò chơi ghép thẻ
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A] dark:text-white">
              Ôn từ vựng nhanh như đang chơi game
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Chạm lần lượt 1 thẻ tiếng Nhật và 1 thẻ nghĩa tiếng Việt tương ứng. Đồng
              hồ tự chạy khi bạn chọn thẻ đầu tiên.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 3: WRITING PRACTICE */}
      <section
        id="demo-writing"
        className="scroll-mt-20 py-16 sm:py-20 bg-[#FAFAFA] dark:bg-[#0B1120]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: EASE }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E11D48] dark:text-[#F43F5E] mb-3">
              03 · Tập viết Kana &amp; Kanji
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A] dark:text-white">
              Luyện viết trực tiếp trên ô vuông chuẩn Nhật
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Dùng chuột hoặc ngón tay vẽ thẳng lên ô chữ mẫu. Có thể ẩn chữ mờ để tự
              kiểm tra khả năng nhớ nét của mình.
            </p>
          </motion.div>

          <div className="lg:col-span-7">
            <WritingDemoCanvas />
          </div>
        </div>
      </section>

      {/* SECTION 4: AI LESSON NOTES */}
      <section
        id="demo-notes"
        className="scroll-mt-20 py-16 sm:py-20 bg-white dark:bg-[#111A2B] border-y border-slate-200/80 dark:border-[#263244]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7 order-2 lg:order-1 rounded-3xl bg-[#FAFAFA] dark:bg-[#0B1120] border border-slate-200 dark:border-[#263244] p-5 sm:p-7 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {NOTE_SAMPLES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setNoteSampleIdx(idx);
                      setNoteState("done");
                      setCopiedNote(false);
                    }}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                      idx === noteSampleIdx
                        ? "bg-[#E11D48] dark:bg-[#F43F5E] border-[#E11D48] dark:border-[#F43F5E] text-white"
                        : "bg-white dark:bg-[#131C2E] border-slate-200 dark:border-[#263244] text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={runNoteDemo}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F172A] dark:bg-white text-white dark:text-[#0F172A] text-xs font-semibold px-4 py-2 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{noteState === "running" ? "Đang chép bài..." : "Chép lại bằng AI"}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white dark:bg-[#131C2E] border border-slate-200 dark:border-[#263244] p-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Nội dung ảnh chụp
                </div>
                <pre className="whitespace-pre-wrap break-words font-jp text-xs sm:text-sm text-[#0F172A] dark:text-slate-100 leading-relaxed">
                  {activeNoteSample.raw}
                </pre>
              </div>

              <div className="rounded-2xl bg-white dark:bg-[#131C2E] border border-[#FECDD3] dark:border-[#9F1239] p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#BE123C] dark:text-[#FDA4AF]">
                    Ghi chú sạch AI chép ra
                  </span>
                  {noteState === "done" && (
                    <button
                      type="button"
                      onClick={copyCleanedNote}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-[#E11D48] cursor-pointer"
                    >
                      {copiedNote ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#10B981]" />
                          <span>Đã chép</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Sao chép</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
                {noteState === "running" ? (
                  <p className="text-xs sm:text-sm text-[#BE123C] dark:text-[#FDA4AF] animate-pulse py-6">
                    Đang đọc ảnh và sắp xếp bố cục...
                  </p>
                ) : (
                  <pre className="whitespace-pre-wrap break-words font-sans text-xs sm:text-[13px] text-[#0F172A] dark:text-slate-100 leading-relaxed">
                    {activeNoteSample.cleaned}
                  </pre>
                )}
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: EASE }}
            className="lg:col-span-5 order-1 lg:order-2"
          >
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E11D48] dark:text-[#F43F5E] mb-3">
              04 · AI chép bài học
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A] dark:text-white">
              Chuyển ảnh chụp vở, slide thành ghi chú gọn đẹp
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Thay vì chép tay lại cả trang bảng, MăngJP giúp trích xuất rõ từng ý,
              giữ trọn mẹo nhớ Kanji và mẫu câu ví dụ để bạn sao chép lưu lại.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 5: AI AUTO-DECK */}
      <section
        id="demo-deck"
        className="scroll-mt-20 py-16 sm:py-20 bg-[#FAFAFA] dark:bg-[#0B1120]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: EASE }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E11D48] dark:text-[#F43F5E] mb-3">
              05 · AI tự tạo bộ thẻ
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A] dark:text-white">
              Dán danh sách từ thô, có ngay bộ thẻ học hoàn chỉnh
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Thử thêm hoặc sửa bất kỳ dòng nào theo dạng{" "}
              <strong className="text-[#0F172A] dark:text-white">
                Từ - Cách đọc - Nghĩa
              </strong>{" "}
              rồi bấm tạo để xem kết quả tức thì.
            </p>
          </motion.div>

          <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#131C2E] border border-slate-200 dark:border-[#263244] p-5 sm:p-7 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Danh sách từ vựng đầu vào:
              </span>
              <button
                type="button"
                onClick={runDeckDemo}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#E11D48] hover:bg-[#BE123C] dark:bg-[#F43F5E] text-white text-xs font-semibold px-4 py-2 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{deckState === "running" ? "Đang tách..." : "Tạo bộ thẻ ngay"}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <textarea
                value={rawDeck}
                onChange={(e) => setRawDeck(e.target.value)}
                rows={5}
                aria-label="Nhập danh sách từ vựng mẫu"
                placeholder="Từ - Cách đọc - Nghĩa"
                className="w-full rounded-2xl border border-slate-200 dark:border-[#263244] bg-[#FAFAFA] dark:bg-[#0B1120] p-4 font-jp text-xs sm:text-sm text-[#0F172A] dark:text-white leading-relaxed focus:outline-none focus:border-[#E11D48]"
              />

              <div className="rounded-2xl bg-[#FAFAFA] dark:bg-[#0B1120] border border-slate-200 dark:border-[#263244] p-4 flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-bold text-[#0F172A] dark:text-white">
                    Bộ thẻ đã tạo
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] dark:bg-[#064E3B] text-[#065F46] dark:text-[#6EE7B7] font-bold">
                    {parsedCards.length} thẻ
                  </span>
                </div>

                {deckState === "running" ? (
                  <div className="text-xs text-[#BE123C] dark:text-[#FDA4AF] animate-pulse py-6 text-center">
                    Đang tách từ vựng &amp; tạo thẻ học...
                  </div>
                ) : (
                  <div className="flex flex-col gap-2 max-h-[190px] overflow-y-auto pr-1">
                    {parsedCards.map((c, idx) => (
                      <div
                        key={`${c.term}-${idx}`}
                        className="rounded-xl bg-white dark:bg-[#131C2E] border border-slate-200/80 dark:border-[#263244] px-3 py-2 flex items-center justify-between gap-2 text-xs"
                      >
                        <span className="font-jp font-bold text-[#0F172A] dark:text-white truncate">
                          {c.term}
                          {c.reading ? ` · ${c.reading}` : ""}
                        </span>
                        <span className="text-slate-600 dark:text-slate-300 shrink-0">
                          {c.meaning}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: QUIZ */}
      <section
        id="demo-quiz"
        className="scroll-mt-20 py-16 sm:py-20 bg-white dark:bg-[#111A2B] border-t border-slate-200/80 dark:border-[#263244]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1 rounded-3xl bg-[#FAFAFA] dark:bg-[#0B1120] border border-slate-200 dark:border-[#263244] p-5 sm:p-7">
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
                  "bg-white dark:bg-[#131C2E] border-slate-200 dark:border-[#263244] text-[#0F172A] dark:text-white hover:border-[#FDA4AF]";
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
                  className="shrink-0 rounded-xl bg-[#0F172A] dark:bg-[#F43F5E] text-white text-xs font-semibold px-4 py-2.5 cursor-pointer"
                >
                  Câu tiếp theo
                </button>
              </div>
            )}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: EASE }}
            className="lg:col-span-5 order-1 lg:order-2"
          >
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E11D48] dark:text-[#F43F5E] mb-3">
              06 · Trắc nghiệm
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A] dark:text-white">
              Kiểm tra nhanh kèm giải thích dễ hiểu
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Mỗi câu hỏi đều có đáp án phản hồi tức thì cùng gợi ý ý nghĩa để bạn nhớ
              sâu hơn thay vì học vẹt.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
