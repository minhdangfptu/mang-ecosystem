"use client";

import { useEffect, useRef, useState } from "react";
import { Mic, MicOff, Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";

export function HeroVideoBanner() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const bgmRef = useRef<HTMLAudioElement>(null);

  const [muted, setMuted] = useState(true);
  const [voiceOn, setVoiceOn] = useState(true);
  const [playing, setPlaying] = useState(true);

  // Sync audio playback state whenever muted / voiceOn / playing changes
  useEffect(() => {
    const v = videoRef.current;
    const b = bgmRef.current;
    if (!v || !b) return;

    if (muted) {
      v.muted = true;
      b.pause();
      return;
    }

    if (voiceOn) {
      // Play full video audio (voice + cheerful music)
      b.pause();
      v.muted = false;
    } else {
      // Mute video audio (hides voice) and play cheerful music-only track synced to video!
      v.muted = true;
      b.currentTime = v.currentTime;
      if (!v.paused) {
        b.play().catch(() => {});
      } else {
        b.pause();
      }
    }
  }, [muted, voiceOn, playing]);

  function toggleMute() {
    const v = videoRef.current;
    if (!v) return;
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (!nextMuted && v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    }
  }

  function toggleVoice() {
    const v = videoRef.current;
    if (!v) return;
    // If master sound is currently muted, unmute immediately so user hears the toggle!
    if (muted) {
      setMuted(false);
      setVoiceOn(true);
      if (v.paused) {
        v.play().catch(() => {});
        setPlaying(true);
      }
      return;
    }
    setVoiceOn((on) => !on);
  }

  function togglePlay() {
    const v = videoRef.current;
    const b = bgmRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      if (b && !muted && !voiceOn) {
        b.currentTime = v.currentTime;
        b.play().catch(() => {});
      }
      setPlaying(true);
    } else {
      v.pause();
      b?.pause();
      setPlaying(false);
    }
  }

  function restartVideo() {
    const v = videoRef.current;
    const b = bgmRef.current;
    if (!v) return;
    v.currentTime = 0;
    v.play().catch(() => {});
    if (b) {
      b.currentTime = 0;
      if (!muted && !voiceOn) b.play().catch(() => {});
    }
    setPlaying(true);
  }

  function handleTimeSync() {
    const v = videoRef.current;
    const b = bgmRef.current;
    if (!v || !b || muted || voiceOn) return;
    if (Math.abs(b.currentTime - v.currentTime) > 0.25) {
      b.currentTime = v.currentTime;
    }
  }

  return (
    <section
      aria-label="Video giới thiệu MăngJP"
      className="relative w-full overflow-hidden bg-[#FAFAFA] dark:bg-[#0B1120] border-b border-slate-200 dark:border-[#263244]"
    >
      {/* Hidden synced music-only track used when Voice is toggled OFF */}
      <audio
        ref={bgmRef}
        src="/video/mangjp-bgm.mp3"
        loop
        preload="none"
      />

      {/* Full-bleed responsive video banner */}
      <div className="relative w-full aspect-video md:aspect-auto md:h-[calc(100svh-72px)] bg-[#FAFAFA] dark:bg-[#0B1120]">
        <video
          ref={videoRef}
          src="/video/mangjp-intro.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onTimeUpdate={handleTimeSync}
          aria-label="Video giới thiệu ứng dụng học tiếng Nhật MăngJP"
          className="w-full h-full object-cover"
        />

        {/* Minimal flat controls (compact on narrow phones, comfortable on desktop) */}
        <div className="absolute bottom-2 right-2 sm:bottom-5 sm:right-6 flex flex-wrap justify-end items-center gap-1 sm:gap-2 z-10">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? "Tạm dừng video" : "Phát video"}
            className="inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-white/90 dark:bg-[#0F172A]/85 backdrop-blur-sm border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-white hover:bg-white dark:hover:bg-[#0F172A] transition-colors cursor-pointer"
          >
            {playing ? <Pause className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
          </button>

          <button
            type="button"
            onClick={restartVideo}
            aria-label="Xem lại từ đầu"
            className="inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-white/90 dark:bg-[#0F172A]/85 backdrop-blur-sm border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-white hover:bg-white dark:hover:bg-[#0F172A] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>

          <button
            type="button"
            onClick={toggleVoice}
            aria-label={voiceOn && !muted ? "Tắt giọng nói (chỉ giữ nhạc nền)" : "Bật giọng nói"}
            className="inline-flex items-center gap-1.5 h-8 sm:h-10 px-2.5 sm:px-3 rounded-lg sm:rounded-xl bg-white/90 dark:bg-[#0F172A]/85 backdrop-blur-sm border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-white hover:bg-white dark:hover:bg-[#0F172A] text-xs font-semibold transition-colors cursor-pointer"
          >
            {voiceOn && !muted ? (
              <>
                <Mic className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#10B981]" />
                <span className="hidden sm:inline">Tắt giọng</span>
              </>
            ) : (
              <>
                <MicOff className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400" />
                <span className="hidden sm:inline">Chỉ nhạc</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "Bật âm thanh" : "Tắt âm thanh"}
            className={`inline-flex items-center gap-1.5 h-8 sm:h-10 px-2.5 sm:px-3.5 rounded-lg sm:rounded-xl backdrop-blur-sm border text-xs font-semibold transition-colors cursor-pointer ${
              muted
                ? "bg-[#E11D48] border-[#E11D48] text-white hover:bg-[#BE123C]"
                : "bg-white/90 dark:bg-[#0F172A]/85 border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-white hover:bg-white"
            }`}
          >
            {muted ? (
              <>
                <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Bật tiếng</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Tắt tiếng</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
