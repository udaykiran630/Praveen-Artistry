import { useEffect, useState } from "react";
import logoImg from "@/assets/logo.png";

let preloaderSettled = false;

/** Returns true once the initial brand preloader begins its reveal transition (or immediately on subsequent client routes). */
export function usePreloaderReady() {
  const [ready, setReady] = useState(preloaderSettled);

  useEffect(() => {
    if (preloaderSettled) {
      setReady(true);
      return;
    }
    if (!document.querySelector("[data-nvj-preloader]")) {
      preloaderSettled = true;
      setReady(true);
      return;
    }
    const onReady = () => setReady(true);
    window.addEventListener("nvj:preloader-ready", onReady, { once: true });
    const safetyTimer = window.setTimeout(() => {
      preloaderSettled = true;
      setReady(true);
    }, 750);
    return () => {
      window.removeEventListener("nvj:preloader-ready", onReady);
      window.clearTimeout(safetyTimer);
    };
  }, []);

  return ready;
}

/**
 * Full-screen luxury brand preloader that showcases the Praveen Artistry logo
 * on initial document load and coordinates the hero entrance right as it fades out.
 */
export function PagePreloader() {
  const [phase, setPhase] = useState<"visible" | "fading" | "done">("visible");

  useEffect(() => {
    let exited = false;
    const minWaitMs = 450;
    const maxWaitMs = 700;
    const fadeMs = 260;
    const startedAt = performance.now();

    let minTimer: number | undefined;
    let fadeTimer: number | undefined;

    const triggerExit = () => {
      if (exited) return;
      exited = true;
      const elapsed = performance.now() - startedAt;
      const remaining = Math.max(0, minWaitMs - elapsed);

      minTimer = window.setTimeout(() => {
        setPhase("fading");
        preloaderSettled = true;
        window.dispatchEvent(new Event("nvj:preloader-ready"));
        fadeTimer = window.setTimeout(() => setPhase("done"), fadeMs);
      }, remaining);
    };

    if (document.readyState !== "loading") {
      triggerExit();
    } else {
      window.addEventListener("DOMContentLoaded", triggerExit, { once: true });
    }

    const hardCapTimer = window.setTimeout(triggerExit, maxWaitMs);

    return () => {
      window.removeEventListener("DOMContentLoaded", triggerExit);
      if (minTimer !== undefined) window.clearTimeout(minTimer);
      if (fadeTimer !== undefined) window.clearTimeout(fadeTimer);
      window.clearTimeout(hardCapTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      data-nvj-preloader
      aria-hidden="true"
      className={`fixed inset-0 z-100 flex flex-col items-center justify-center bg-[#040D1E] transition-all duration-300 ease-out ${
        phase === "fading" ? "pointer-events-none scale-[1.02] opacity-0" : "opacity-100"
      }`}
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 45%, rgba(16, 44, 87, 0.52) 0%, #040D1E 62%, #020712 100%)",
      }}
    >
      {/* Ambient golden radial halo */}
      <div className="pointer-events-none relative flex items-center justify-center">
        <div className="absolute h-52 w-52 rounded-full bg-[#FBC44B]/12 blur-3xl" />

        {/* Concentric golden studio rings */}
        <div className="relative flex h-44 w-44 items-center justify-center rounded-full sm:h-48 sm:w-48">
          <div className="absolute inset-0 animate-[spin_9s_linear_infinite] rounded-full border border-dashed border-[#FBC44B]/30" />
          <div className="absolute inset-2.5 animate-[spin_2.2s_linear_infinite] rounded-full border-2 border-[#FBC44B]/15 border-t-[#FBC44B] border-r-[#FFE599]/70 shadow-[0_0_24px_rgba(251,196,75,0.22)]" />
          <div className="absolute inset-5 rounded-full border border-white/10 bg-[#040D1E]/75 backdrop-blur-sm" />

          {/* Brand logo */}
          <img
            src={logoImg}
            alt="Praveen Artistry"
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="nvj-preloader-logo relative z-10 h-12 w-auto max-w-32 object-contain sm:h-14 sm:max-w-36"
          />
        </div>
      </div>

      {/* Golden progress bar & studio caption */}
      <div className="mt-8 flex flex-col items-center gap-3 px-6 text-center">
        <div className="h-0.5 w-44 overflow-hidden rounded-full bg-white/10">
          <div className="nvj-preloader-bar h-full w-1/2 rounded-full bg-linear-to-r from-transparent via-[#FBC44B] to-[#FFE599] shadow-[0_0_12px_#FBC44B]" />
        </div>
        <p className="font-display text-[10px] font-bold uppercase tracking-[0.26em] text-[#FBC44B]/85">
          Praveen Artistry · Studio &amp; Academy
        </p>
      </div>
    </div>
  );
}
