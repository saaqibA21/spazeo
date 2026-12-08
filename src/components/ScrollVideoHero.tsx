import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const TOTAL_FRAMES = 240;
const AUTOPLAY_FPS = 24;

interface VideoProfile {
  folder: string;
  srcW: number;
  cropY: number;
  cropH: number;
}

const DESKTOP_PROFILE: VideoProfile = {
  folder: '/scroll-frames',
  srcW: 1280,
  cropY: 0,
  cropH: 720,
};

const MOBILE_PROFILE: VideoProfile = {
  folder: '/scroll-frames-mobile',
  srcW: 720,
  cropY: 0,
  cropH: 1280,
};

function frameUrl(profile: VideoProfile, index: number): string {
  const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, index));
  return `${profile.folder}/frame_${String(clamped).padStart(3, '0')}.webp`;
}

export const ScrollVideoHero: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  const profile = isMobile ? MOBILE_PROFILE : DESKTOP_PROFILE;
  const profileRef = useRef<VideoProfile>(profile);
  profileRef.current = profile;

  const framesRef = useRef<(HTMLImageElement | null)[]>(new Array(TOTAL_FRAMES).fill(null));
  const targetProgressRef = useRef(0);
  const smoothFrameRef = useRef(0);
  const lastDrawnFrameRef = useRef(-1);
  const inViewRef = useRef(true);
  const rafRef = useRef<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const drawFrame = (rawIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const activeProfile = profileRef.current;
    const frames = framesRef.current;
    let img = frames[rawIndex];

    if (!img || !img.complete || img.naturalWidth === 0) {
      let bestOffset = TOTAL_FRAMES;
      for (let i = 0; i < TOTAL_FRAMES; i++) {
        const candidate = frames[i];
        if (candidate && candidate.complete && candidate.naturalWidth > 0) {
          const dist = Math.abs(i - rawIndex);
          if (dist < bestOffset) {
            bestOffset = dist;
            img = candidate;
          }
        }
      }
    }

    if (!img || !img.complete || img.naturalWidth === 0) return;

    const cw = canvas.width;
    const ch = canvas.height;
    if (cw === 0 || ch === 0) return;

    const scale = Math.max(cw / activeProfile.srcW, ch / activeProfile.cropH);
    const drawW = activeProfile.srcW * scale;
    const drawH = activeProfile.cropH * scale;
    const dx = (cw - drawW) / 2;
    const dy = (ch - drawH) / 2;

    ctx.drawImage(
      img,
      0,
      activeProfile.cropY,
      activeProfile.srcW,
      activeProfile.cropH,
      dx,
      dy,
      drawW,
      drawH
    );
  };

  useEffect(() => {
    let cancelled = false;
    const activeProfile = isMobile ? MOBILE_PROFILE : DESKTOP_PROFILE;
    framesRef.current = new Array(TOTAL_FRAMES).fill(null);
    lastDrawnFrameRef.current = -1;

    const loadSingle = (idx: number): Promise<void> =>
      new Promise((resolve) => {
        if (cancelled) return resolve();
        if (framesRef.current[idx]) return resolve();
        const img = new Image();
        img.decoding = 'async';
        img.src = frameUrl(activeProfile, idx);
        img.onload = () => {
          if (!cancelled) {
            framesRef.current[idx] = img;
            if (idx === 0 && lastDrawnFrameRef.current === -1) {
              drawFrame(0);
              lastDrawnFrameRef.current = 0;
            }
          }
          resolve();
        };
        img.onerror = () => resolve();
      });

    const runPreload = async () => {
      await loadSingle(0);
      await Promise.all(Array.from({ length: 23 }, (_, k) => loadSingle(k + 1)));

      for (let start = 24; start < TOTAL_FRAMES; start += 16) {
        if (cancelled) break;
        const batch: Promise<void>[] = [];
        for (let i = start; i < Math.min(TOTAL_FRAMES, start + 16); i++) {
          batch.push(loadSingle(i));
        }
        await Promise.all(batch);
      }
    };

    runPreload();
    return () => {
      cancelled = true;
    };
  }, [isMobile]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      drawFrame(Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(smoothFrameRef.current))));
    };

    resize();
    window.addEventListener('resize', resize);

    let lastTime = performance.now();

    const startLoop = () => {
      if (rafRef.current !== null) return;
      lastTime = performance.now();

      const tick = (now: number) => {
        if (!inViewRef.current) {
          rafRef.current = null;
          return;
        }

        const dt = Math.min(100, Math.max(0, now - lastTime));
        lastTime = now;
        const target = targetProgressRef.current;
        let settled = false;

        if (target < 0.015) {
          smoothFrameRef.current =
            (smoothFrameRef.current + (dt / 1000) * AUTOPLAY_FPS) % TOTAL_FRAMES;
        } else {
          const normalizedScroll = (target - 0.015) / 0.985;
          const targetFrame = normalizedScroll * (TOTAL_FRAMES - 1);
          const diff = targetFrame - smoothFrameRef.current;
          if (Math.abs(diff) < 0.08) {
            smoothFrameRef.current = targetFrame;
            settled = true;
          } else {
            smoothFrameRef.current += diff * 0.16;
          }
        }

        const frameIdx = Math.max(
          0,
          Math.min(TOTAL_FRAMES - 1, Math.round(smoothFrameRef.current))
        );

        if (frameIdx !== lastDrawnFrameRef.current) {
          drawFrame(frameIdx);
          lastDrawnFrameRef.current = frameIdx;
        }

        setScrollProgress((prev) => (Math.abs(prev - target) > 0.012 ? target : prev));

        // Pause RAF automatically when user is paused mid-scroll instead of burning CPU/GPU at rest
        if (settled) {
          rafRef.current = null;
          return;
        }
        rafRef.current = requestAnimationFrame(tick);
      };

      rafRef.current = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        inViewRef.current = visible;
        if (visible) startLoop();
      },
      { threshold: 0 }
    );
    observer.observe(section);

    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      const visible = rect.bottom > 0 && rect.top < window.innerHeight;
      inViewRef.current = visible;
      if (!visible) return;
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      targetProgressRef.current = Math.max(0, Math.min(1, -rect.top / scrollable));
      startLoop();
    };

    onScroll();
    startLoop();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const actTwoOpacity =
    scrollProgress < 0.28
      ? 0
      : scrollProgress < 0.42
      ? (scrollProgress - 0.28) / 0.14
      : scrollProgress < 0.6
      ? 1
      : Math.max(0, 1 - (scrollProgress - 0.6) / 0.12);
  const actThreeOpacity = Math.max(0, Math.min(1, (scrollProgress - 0.66) / 0.14));
  const overlayStrength = Math.max(actTwoOpacity, actThreeOpacity);

  return (
    <section
      ref={sectionRef}
      className="relative h-[380vh] bg-obsidian text-ivory"
      aria-label="Spazeo Harvest to Export Journey"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block bg-obsidian"
        />

        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background:
              'linear-gradient(180deg, rgba(20,11,13,0.45) 0%, rgba(20,11,13,0) 22%, rgba(20,11,13,0) 70%, rgba(20,11,13,0.68) 100%)',
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            opacity: overlayStrength,
            background:
              'linear-gradient(90deg, rgba(20,11,13,0.78) 0%, rgba(20,11,13,0.42) 48%, rgba(20,11,13,0.12) 100%)',
          }}
        />

        <div className="relative z-10 h-full w-full max-w-7xl mx-auto px-5 sm:px-8 flex flex-col justify-between pt-24 pb-8 sm:pb-14">
          <div className="relative flex-1 flex items-center max-w-2xl pb-6">
            <div
              className="absolute inset-x-0"
              style={{
                opacity: actTwoOpacity,
                transform: `translateY(${(1 - actTwoOpacity) * 20}px)`,
                pointerEvents: actTwoOpacity > 0.2 ? 'auto' : 'none',
              }}
            >
              <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-semibold leading-[1.06] tracking-tight text-ivory">
                Direct Farm Procurement &amp; Precision Grading
              </h2>
              <p className="mt-4 sm:mt-5 text-sm sm:text-lg text-ivory/85 leading-relaxed max-w-xl">
                We procure directly from partner farmers and primary mills, operating dedicated warehousing to safeguard calibre, moisture thresholds, and international phytosanitary compliance.
              </p>
            </div>

            <div
              className="absolute inset-x-0"
              style={{
                opacity: actThreeOpacity,
                transform: `translateY(${(1 - actThreeOpacity) * 20}px)`,
                pointerEvents: actThreeOpacity > 0.2 ? 'auto' : 'none',
              }}
            >
              <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-semibold leading-[1.06] tracking-tight text-ivory">
                Sealed for Ten Global Trade Corridors
              </h2>
              <p className="mt-4 sm:mt-5 text-sm sm:text-lg text-ivory/85 leading-relaxed max-w-xl">
                From Chennai port terminals to Vietnam, Taiwan, Singapore, Malaysia, China, Thailand, Sri Lanka, Dubai, and Indonesia—over 400 consignments delivered with Watts Logistics.
              </p>
              <div className="mt-5 sm:mt-7">
                <Link
                  to="/companies"
                  className="inline-flex items-center gap-2.5 px-5 py-3 sm:px-6 sm:py-3.5 bg-gold text-obsidian text-xs font-semibold uppercase tracking-[0.14em] rounded-sm hover:bg-amber-300 transition-colors"
                >
                  <span>Discover Our Six Companies</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto max-w-xs sm:max-w-none mx-auto">
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-crimson text-ivory text-xs font-semibold uppercase tracking-[0.14em] rounded-sm hover:bg-crimsondeep transition-colors shadow-lg"
            >
              <span>Explore Commodities</span>
              <ArrowRight className="w-4 h-4 text-gold" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-obsidian/65 backdrop-blur-sm border border-gold/75 text-gold text-xs font-semibold uppercase tracking-[0.14em] rounded-sm hover:bg-gold hover:text-obsidian transition-colors shadow-lg"
            >
              <span>Request Export Quote</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
