"use client";

import { useEffect, useRef, useState } from "react";
import { Eraser, Eye, EyeOff } from "lucide-react";

const PRACTICE_CHARS = [
  { char: "席", reading: "セキ / せき", meaning: "Chỗ ngồi" },
  { char: "駅", reading: "エキ / えき", meaning: "Nhà ga" },
  { char: "あ", reading: "a", meaning: "Hiragana" },
  { char: "か", reading: "ka", meaning: "Hiragana" },
];

export function WritingDemoCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const [charIdx, setCharIdx] = useState(0);
  const [showGuide, setShowGuide] = useState(true);
  const [strokeCount, setStrokeCount] = useState(0);

  const current = PRACTICE_CHARS[charIdx];

  function getPoint(e: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  }

  function clearCanvas() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setStrokeCount(0);
  }

  useEffect(() => {
    clearCanvas();
  }, [charIdx]);

  function onPointerDown(e: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    canvas.setPointerCapture(e.pointerId);
    const { x, y } = getPoint(e);
    drawingRef.current = true;
    const isDark = document.documentElement.classList.contains("dark");
    ctx.strokeStyle = isDark ? "#F8FAFC" : "#0F172A";
    ctx.lineWidth = 14;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(x, y);
  }

  function onPointerMove(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawingRef.current) return;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const { x, y } = getPoint(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  }

  function onPointerUp() {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    setStrokeCount((c) => c + 1);
  }

  return (
    <div className="rounded-3xl bg-[#FAFAFA] dark:bg-[#0B1120] border border-slate-200 dark:border-[#263244] p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex flex-wrap items-center gap-1.5">
          {PRACTICE_CHARS.map((item, idx) => (
            <button
              key={item.char}
              type="button"
              onClick={() => setCharIdx(idx)}
              className={`font-jp w-10 h-10 rounded-xl border text-lg font-bold transition-colors cursor-pointer ${
                idx === charIdx
                  ? "bg-[#E11D48] dark:bg-[#F43F5E] border-[#E11D48] dark:border-[#F43F5E] text-white"
                  : "bg-white dark:bg-[#131C2E] border-slate-200 dark:border-[#263244] text-[#0F172A] dark:text-white hover:border-[#FDA4AF]"
              }`}
            >
              {item.char}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowGuide((g) => !g)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white dark:bg-[#131C2E] border border-slate-200 dark:border-[#263244] px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-[#FDA4AF] cursor-pointer"
          >
            {showGuide ? (
              <>
                <EyeOff className="w-3.5 h-3.5" />
                <span>Ẩn mẫu</span>
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5" />
                <span>Hiện mẫu</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={clearCanvas}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white dark:bg-[#131C2E] border border-slate-200 dark:border-[#263244] px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-[#FDA4AF] cursor-pointer"
          >
            <Eraser className="w-3.5 h-3.5" />
            <span>Xóa nét</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center gap-4">
        <div className="relative w-full max-w-[300px] aspect-square rounded-2xl bg-white dark:bg-[#131C2E] border border-[#FECDD3] dark:border-[#9F1239] kanji-grid overflow-hidden select-none">
          {showGuide && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center font-jp text-[150px] sm:text-[190px] font-bold text-slate-200/80 dark:text-slate-700/60 leading-none"
            >
              {current.char}
            </span>
          )}
          <canvas
            ref={canvasRef}
            width={420}
            height={420}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            className="relative z-10 w-full h-full touch-none cursor-crosshair"
          />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
          <span>
            <strong className="font-jp text-[#0F172A] dark:text-white">{current.char}</strong>{" "}
            · {current.reading} · {current.meaning}
          </span>
          <span className="text-slate-400">Đã vẽ {strokeCount} nét</span>
        </div>
      </div>
    </div>
  );
}
