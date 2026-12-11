"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { WHATSAPP_URL } from "@/lib/constants";
import { registerGsap, ScrollTrigger } from "@/lib/motion/gsap-register";

/* Scroll film hero for /preview: 192 frames scrubbed with GSAP ScrollTrigger.
   Progressive load (poster, every 8th, then the rest). Reduced motion shows the end poster only. */

const FRAMES = 192;
const CREAM = "#F8F5F1";
const FILM_END = 0.82;   // the emblem is fully built by frame 160, so the film finishes here
const SETTLE = 160;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Visible across [a, b]. Fully on at the start when a is 0, and at the end when b is 1. */
const band = (p: number, a: number, b: number, fade = 0.05) => {
  const enter = a <= 0 ? 1 : clamp((p - a) / fade);
  const leave = b >= 1 ? 1 : clamp((b - p) / fade);
  return Math.min(enter, leave);
};

function frameSrc(dir: "d" | "m", i: number) {
  return `/hero-film/${dir}/f${String(i + 1).padStart(3, "0")}.webp`;
}

/** Horizontal focus for mobile cover crop: centre through emblem build, then ease right. */
function mobileFocus(frameIndex: number) {
  // 0 = frame centre, 1 = emblem centred; eases across the build instead of jumping
  return clamp((frameIndex - 110) / 50);
}
const EMBLEM_X = 0.67;
const SEAM_A = 146;
const SEAM_B = 161;

function nearestLoaded(images: (HTMLImageElement | null)[], i: number) {
  let k = i;
  while (k >= 0 && !(images[k]?.complete && images[k]!.naturalWidth)) k--;
  if (k >= 0) return images[k];
  for (let j = i + 1; j < images.length; j++) {
    if (images[j]?.complete && images[j]!.naturalWidth) return images[j];
  }
  return null;
}

/** Headline that arrives word by word with the scroll and leaves the same way. */
function Words({ text, o }: { text: string; o: number }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, k) => {
        const v = clamp(o * 1.45 - (k / Math.max(1, words.length - 1)) * 0.45);
        return (
          <span key={k} className="inline-block" style={{ opacity: v, transform: `translateY(${(1 - v) * 0.55}em) rotate(${(1 - v) * 4}deg)`, filter: `blur(${(1 - v) * 8}px)`, transformOrigin: "left bottom" }}>
            {w}{k < words.length - 1 ? "\u00a0" : ""}
          </span>
        );
      })}
    </>
  );
}

export default function HeroFilm() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const progressRef = useRef(0);
  const frameRef = useRef(-1);
  const [progress, setProgress] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [phone, setPhone] = useState(false);
  const drawRef = useRef({ ox: 0, oy: 0, dw: 0, dh: 0, w: 0, h: 0 });
  const tiltRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const flyRef = useRef<HTMLDivElement>(null);
  const cropRef = useRef<HTMLCanvasElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const dimRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(still);
    document.documentElement.setAttribute("data-film", "");
    if (still) document.documentElement.setAttribute("data-logo-landed", "");
    const mq = window.matchMedia("(max-width: 767px)");
    const onMq = () => setPhone(mq.matches);
    onMq();
    mq.addEventListener("change", onMq);
    return () => {
      mq.removeEventListener("change", onMq);
      document.documentElement.removeAttribute("data-film");
    };
  }, []);

  useEffect(() => {
    if (reduced) return;

    registerGsap();
    const section = sectionRef.current!;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    let mobile = window.innerWidth < 768;
    let dir: "d" | "m" = mobile ? "m" : "d";
    let cancelled = false;

    // frames 147-160 are where two film clips were joined (a wrong half emblem, then a cut through black).
    // The film skips them: the exploding tiles blend straight into the finished emblem behind a warm flash.
    const paint = (index: number, alpha: number, w: number, h: number) => {
      const img = nearestLoaded(imagesRef.current, index);
      if (!img) return false;
      const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      const centred = dw > w ? clamp((EMBLEM_X * dw - w / 2) / (dw - w)) : 0.5;
      const focus = mobile ? 0.5 + (centred - 0.5) * mobileFocus(index) : 0.5;
      const ox = (w - dw) * focus;
      const oy = (h - dh) * 0.5;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, ox, oy, dw, dh);
      ctx.globalAlpha = 1;
      drawRef.current = { ox, oy, dw, dh, w, h };
      return true;
    };

    const draw = (index: number) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const tw = Math.round(w * dpr);
      const th = Math.round(h * dpr);
      if (canvas.width !== tw || canvas.height !== th) {
        canvas.width = tw;
        canvas.height = th;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#0E0C0B";
      ctx.fillRect(0, 0, w, h);

      if (index > SEAM_A && index < SEAM_B) {
        const t = (index - SEAM_A) / (SEAM_B - SEAM_A);
        const a = t * t * (3 - 2 * t);
        if (!paint(SEAM_A, 1, w, h)) return;
        paint(SEAM_B, a, w, h);
        // the flash where the pieces lock together
        const d = drawRef.current, fx = d.ox + EMBLEM_X * d.dw, fy = d.oy + 0.45 * d.dh, r = d.dh * 0.55;
        const g = ctx.createRadialGradient(fx, fy, 0, fx, fy, r);
        const k = Math.sin(t * Math.PI);
        g.addColorStop(0, `rgba(255,214,170,${0.85 * k})`);
        g.addColorStop(0.35, `rgba(242,140,80,${0.45 * k})`);
        g.addColorStop(1, "rgba(242,140,80,0)");
        ctx.globalCompositeOperation = "lighter";
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.globalCompositeOperation = "source-over";
        return;
      }
      paint(Math.round(index), 1, w, h);
    };

    const loadFrame = (i: number) => {
      const existing = imagesRef.current[i];
      if (existing && existing.dataset.heroFrame === "1") return;
      const img = new Image();
      img.dataset.heroFrame = "1";
      img.decoding = "async";
      img.src = frameSrc(dir, i);
      img.onload = () => {
        if (cancelled) return;
        if (Math.abs(i - frameRef.current) < 4 || frameRef.current < 0) {
          draw(Math.max(frameRef.current, 0));
        }
      };
      imagesRef.current[i] = img;
    };

    const loadProgressive = () => {
      imagesRef.current = new Array(FRAMES).fill(null);
      // Poster first so scrubbing has a picture immediately, then every 8th frame, then the rest
      const poster = new Image();
      poster.decoding = "async";
      poster.src = "/hero-film/poster.jpg";
      poster.onload = () => {
        if (cancelled) return;
        if (!imagesRef.current[0] || imagesRef.current[0]!.dataset.heroFrame !== "1") {
          imagesRef.current[0] = poster;
        }
        draw(Math.max(frameRef.current, 0));
      };
      imagesRef.current[0] = poster;

      for (let i = 0; i < FRAMES; i += 8) loadFrame(i);
      window.setTimeout(() => {
        if (cancelled) return;
        for (let i = 0; i < FRAMES; i++) {
          if (i % 8 !== 0) loadFrame(i);
        }
      }, 120);
    };

    loadProgressive();

    let target = 0, current = -1, glide = 0;
    // desktop mouse tilt: the film leans away from the pointer, the words toward it
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    let mx = 0, my = 0, tx = 0, ty = 0;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    if (finePointer) window.addEventListener("pointermove", onMove, { passive: true });
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    // the real emblem lifts off the film: find its bright tiles in the frame, copy them, fly the copy to the corner
    let found: { x: number; y: number; w: number; h: number; frame: number } | null = null;
    const findEmblem = () => {
      const c = canvasRef.current, d = drawRef.current;
      if (!c || !d.w) return null;
      if (found && Math.abs(found.frame - frameRef.current) < 3) return found;
      const sx = c.width / d.w, data = ctx.getImageData(0, 0, c.width, c.height).data;
      const floor = d.oy + 0.64 * d.dh;            // below this is the reflection on the floor
      let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
      for (let y = 0; y < Math.min(d.h, floor); y += 3) {
        for (let x = 0; x < d.w; x += 3) {
          const i = (Math.round(y * sx) * c.width + Math.round(x * sx)) * 4;
          if (data[i] * 0.3 + data[i + 1] * 0.59 + data[i + 2] * 0.11 > 150) {
            x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
          }
        }
      }
      if (x1 < 0) return null;
      const pad = 6;
      found = { x: Math.max(0, x0 - pad), y: Math.max(0, y0 - pad), w: Math.min(d.w, x1 + pad) - Math.max(0, x0 - pad), h: Math.min(d.h, y1 + pad) - Math.max(0, y0 - pad), frame: frameRef.current };
      const crop = cropRef.current;
      if (crop) {
        crop.width = Math.round(found.w * sx);
        crop.height = Math.round(found.h * sx);
        const cx2 = crop.getContext("2d")!;
        cx2.drawImage(c, found.x * sx, found.y * sx, found.w * sx, found.h * sx, 0, 0, crop.width, crop.height);
        // keep only the lit tiles: dark background pixels become see-through
        const img = cx2.getImageData(0, 0, crop.width, crop.height), px = img.data;
        for (let i = 0; i < px.length; i += 4) {
          const lum = px[i] * 0.3 + px[i + 1] * 0.59 + px[i + 2] * 0.11;
          px[i + 3] = Math.round(255 * clamp((lum - 45) / 70));
        }
        cx2.putImageData(img, 0, 0);
      }
      return found;
    };

    const flight = () => {
      const box = flyRef.current, p = progressRef.current;
      const ph = window.innerWidth < 768;
      // lands just before the end, so the real logo always takes over (earlier on phones, where flick scrolling overshoots)
      const t = ph ? clamp((p - 0.9) / 0.07) : clamp((p - 0.93) / 0.064);
      const flying = t > 0 && t < 1;
      document.documentElement.toggleAttribute("data-logo-flying", flying);
      document.documentElement.toggleAttribute("data-logo-landed", t >= 1);
      // the film darkens as the emblem leaves it, and stays a little darker once it has gone
      // on phones the emblem fills the screen, so the film must darken further or the original shows under the flying copy
      const peak = ph ? 0.93 : 0.72, rest = ph ? 0.66 : 0.4;
      if (dimRef.current) dimRef.current.style.opacity = String(t <= 0 ? 0 : t >= 1 ? rest : Math.min(peak, t * (ph ? 6 : 3)) * (1 - t) + rest * t);
      if (!box) return;
      if (!flying) { box.style.opacity = "0"; if (t <= 0) found = null; return; }
      const em = findEmblem(), nav = document.querySelector<HTMLElement>("header img"), c = canvasRef.current;
      if (!em || !nav || !c) return;
      // canvas pixels to screen, through the drift, push and tilt layers
      const cr = c.getBoundingClientRect(), k = cr.width / drawRef.current.w;
      const sx = cr.left + em.x * k, sy = cr.top + em.y * k, sw = em.w * k, sh = em.h * k;
      const r = nav.getBoundingClientRect(), e = ease(t);
      const x = sx + (r.left - sx) * e, y = sy + (r.top - sy) * e;
      // on phones the emblem fills the screen: it shrinks fast as it lifts, so a huge copy never hangs half off the screen
      const es = ph ? Math.sqrt(e) : e;
      const w = sw + (r.width - sw) * es, h = sh + (r.height - sh) * es;
      box.style.opacity = "1";
      const lift = 1 + 0.14 * Math.sin(Math.min(1, t / 0.3) * Math.PI / 2) * (1 - e);   // it rises and swells before it flies
      box.style.transform = `translate3d(${x}px, ${y - (1 - e) * Math.min(1, t / 0.3) * 18}px, 0) scale(${lift})`;
      box.style.width = `${w}px`;
      box.style.height = `${h}px`;
      const tiles = cropRef.current, logo = logoRef.current;
      if (tiles) tiles.style.opacity = String(1 - clamp((e - 0.25) / 0.45));
      if (logo) {
        // the logo file's emblem sits at x 31-69%, y 19-63%: start with that part over the tiles, end with the whole file
        const lw = w / (0.38 + (1 - 0.38) * e);
        logo.style.width = logo.style.height = `${lw}px`;
        logo.style.left = `${-0.31 * lw * (1 - e)}px`;
        logo.style.top = `${-0.19 * lw * (1 - e)}px`;
        logo.style.opacity = String(clamp((e - 0.2) / 0.4));
        logo.style.clipPath = `inset(0 0 ${(1 - clamp((e - 0.72) / 0.26)) * 32}% 0)`;   // wordmark only once it is small and clear of the headline
      }
    };

    const tick = () => {
      if (finePointer) {
        mx += (tx - mx) * 0.06;
        my += (ty - my) * 0.06;
        if (tiltRef.current) tiltRef.current.style.transform = `translate3d(${-mx * 18}px, ${-my * 12}px, 0) scale(1.04)`;
        if (textRef.current) textRef.current.style.transform = `translate3d(${mx * 8}px, ${my * 5}px, 0)`;
      }
      flight();
      current = current < 0 ? target : current + (target - current) * 0.14;
      if (Math.abs(target - current) < 0.05) current = target;
      // inside the seam blend, redraw in small steps so the crossfade is smooth
      const i = current > SEAM_A && current < SEAM_B ? Math.round(current * 12) / 12 : Math.round(current);
      if (i !== frameRef.current) {
        frameRef.current = i;
        draw(i);
      }
      glide = requestAnimationFrame(tick);
    };
    glide = requestAnimationFrame(tick);

    const applyProgress = (p: number) => {
      const next = clamp(p);
      progressRef.current = next;
      setProgress(next);
      target = (next < FILM_END ? (next / FILM_END) * SETTLE : SETTLE + ((next - FILM_END) / (1 - FILM_END)) * (FRAMES - 1 - SETTLE));
    };

    // Layout-based progress stays correct with Lenis; ScrollTrigger scrub keeps the
    // pinned film in sync for the same range.
    const progressFromLayout = () => {
      const total = section.offsetHeight - window.innerHeight;
      if (total <= 0) return 0;
      return clamp(-section.getBoundingClientRect().top / total);
    };

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        applyProgress(progressFromLayout());
      });
    };

    const st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => applyProgress(self.progress),
    });

    const onResize = () => {
      const nextMobile = window.innerWidth < 768;
      if (nextMobile !== mobile) {
        mobile = nextMobile;
        dir = mobile ? "m" : "d";
        imagesRef.current = [];
        loadProgressive();
      }
      draw(Math.max(frameRef.current, 0));
      ScrollTrigger.refresh();
      applyProgress(progressFromLayout());
    };

    applyProgress(progressFromLayout());
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      cancelled = true;
      st.kill();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(glide);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeAttribute("data-logo-flying");
      document.documentElement.removeAttribute("data-logo-landed");
    };
  }, [reduced]);

  const push = clamp((progress - FILM_END) / (1 - FILM_END));
  const beats = [
    { o: band(progress, 0, 0.13), title: "Every brand starts with a spark." },
    { o: band(progress, 0.17, 0.34), title: "Ours is built from the work.",
      body: "Every reel, post and page we have made becomes part of what we build next." },
    { o: band(progress, 0.38, 0.56), title: "Reels. Posts. Websites. Brands.",
      body: "Everything a business needs to look premium online, made by one team in Hyderabad." },
    { o: band(progress, 0.6, 0.8), title: "Each piece finds its place.",
      body: "Strategy first, so every post, page and ad works toward the same goal." },
  ];
  const finalO = band(progress, 0.8, 1);
  const scrollCue = clamp(1 - progress / 0.08);
  const chapter = Math.min(5, Math.floor(progress / 0.2) + 1);

  const cta = (
    <div className="mt-7 flex flex-wrap gap-3">
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="preview-btn-primary">
        Chat on WhatsApp
      </a>
      <Link href="/portfolio" className="preview-btn-secondary">
        See our work
      </Link>
    </div>
  );

  if (reduced) {
    return (
      <section
        aria-label="Built from the work"
        className="relative w-full min-h-[100svh] flex items-end md:items-center"
        style={{ background: "#0E0C0B" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hero-film/poster-end.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-right"
          fetchPriority="high"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #0E0C0B 0%, #0E0C0Bcc 36%, transparent 62%), linear-gradient(0deg, #0E0C0B 0%, transparent 45%)",
          }}
        />
        <div className="relative z-10 w-full max-w-[640px] px-[var(--pv-pad)] pb-16 pt-28 md:pb-0 md:pl-[clamp(24px,6vw,96px)]">
          <h1
            className="preview-heading"
            style={{ fontSize: "clamp(44px, 6vw, 96px)", color: CREAM }}
          >
            Let&apos;s build yours.
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed md:text-lg" style={{ color: "#CFC4BA" }}>
            Social media, animated reels, websites and branding for businesses that want to look premium.
          </p>
          {cta}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      aria-label="Built from the work"
      className="relative w-full"
      style={{ height: "400vh", background: "#0E0C0B" }}
    >
      <h1 className="sr-only">TrustNova: brand, website and digital marketing studio</h1>
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        <div ref={tiltRef} className="absolute inset-0" style={{ willChange: "transform" }}>
        <div className="pv-drift absolute inset-0">
        <div
          className="pv-push absolute inset-0"
          style={{
            // phones: lift the emblem into the top half so the closing words sit on the dark floor, not over it
            transform: phone ? `translateY(${-clamp((progress - 0.74) / 0.1) * 17}%) scale(${1.02 + push * 0.05})`
              : `scale(${1 + push * 0.12}) translateY(${push * -2}%)`,
            willChange: "transform",
          }}
        >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hero-film/poster.jpg"
          alt=""
          aria-hidden
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden />
        </div>
        </div>
        </div>
        <div ref={dimRef} className="pointer-events-none absolute inset-0" style={{ background: "#0E0C0B", opacity: 0 }} aria-hidden />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <div ref={flyRef} className="pv-fly" aria-hidden>
          <canvas ref={cropRef} className="absolute inset-0 h-full w-full" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img ref={logoRef} src="/logo.png" alt="" className="absolute max-w-none" style={{ opacity: 0 }} />
        </div>
        {/* once the emblem settles it keeps breathing: a slow warm glow and drifting embers */}
        <div className="pv-glow" style={{ opacity: push }} aria-hidden />
        <div className="pv-embers" style={{ opacity: clamp((progress - 0.7) / 0.1) }} aria-hidden>
          {Array.from({ length: 14 }, (_, k) => <span key={k} style={{ left: `${52 + ((k * 37) % 40)}%`, animationDelay: `${(k * 0.73) % 6}s`, animationDuration: `${6 + (k % 5)}s` }} />)}
        </div>

        {/* Soft left / bottom fade so cream type stays readable without covering the emblem */}
        <div
          className="pointer-events-none absolute inset-0 hidden md:block"
          style={{
            background: "linear-gradient(90deg, #0E0C0Bf2 0%, #0E0C0B99 28%, transparent 52%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 md:hidden"
          style={{
            background: "linear-gradient(0deg, #0E0C0Bf2 0%, #0E0C0Bb3 30%, transparent 52%)",
          }}
        />

        <div className="absolute inset-0 flex items-end md:items-center">
          <div className="relative w-full md:w-1/2 px-6 pb-16 md:pb-0 md:pl-[clamp(24px,6vw,96px)] pt-24">
            <div ref={textRef} className="relative min-h-[220px] max-w-[560px] md:min-h-[320px]" style={{ willChange: "transform" }}>
              {beats.map((b) => (
                <div
                  key={b.title}
                  className="absolute inset-x-0 bottom-0 md:inset-y-0 md:flex md:flex-col md:justify-center"
                  style={{ opacity: b.o > 0 ? 1 : 0, pointerEvents: "none" }}
                >
                  <p className="preview-heading" style={{ fontSize: "clamp(40px, 5.6vw, 92px)", color: CREAM }}>
                    <Words text={b.title} o={b.o} />
                  </p>
                  {b.body && (
                    <p className="mt-5 max-w-md text-base leading-relaxed md:text-lg" style={{ color: "#CFC4BA", opacity: b.o, transform: `translateY(${(1 - b.o) * 16}px)` }}>
                      {b.body}
                    </p>
                  )}
                </div>
              ))}

              <div
                className="absolute inset-x-0 bottom-0 md:inset-y-0 md:flex md:flex-col md:justify-center"
                style={{ opacity: finalO > 0 ? 1 : 0, pointerEvents: finalO > 0.4 ? "auto" : "none" }}
              >
                <p className="preview-heading" style={{ fontSize: "clamp(44px, 6vw, 96px)", color: CREAM }}>
                  <Words text="Let's build yours." o={finalO} />
                </p>
                <p className="mt-5 max-w-md text-base leading-relaxed md:text-lg" style={{ color: "#CFC4BA", opacity: clamp(finalO * 1.4 - 0.3), transform: `translateY(${(1 - finalO) * 16}px)` }}>
                  Tell us about your business on WhatsApp. We reply with ideas, not a sales pitch.
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {["Animated reels", "Social media", "Websites", "Branding", "Google and Meta ads"].map((t, k) => (
                    <li key={t} className="pv-chip" style={{ opacity: clamp((progress - 0.83 - k * 0.012) / 0.04), transform: `translateY(${(1 - clamp((progress - 0.83 - k * 0.012) / 0.04)) * 10}px)` }}>{t}</li>
                  ))}
                </ul>
                <div style={{ opacity: clamp(finalO * 1.5 - 0.5) }}>{cta}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="pv-chapter hidden md:flex" aria-hidden>
          <span style={{ color: CREAM }}>0{chapter}</span>
          <span className="pv-bar"><span style={{ transform: `scaleY(${progress})` }} /></span>
          <span>05</span>
        </div>

        <div
          className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
          style={{ opacity: scrollCue, pointerEvents: "none" }}
          aria-hidden
        >
          <span
            className="text-[10px] font-semibold uppercase tracking-[0.28em]"
            style={{ color: "rgba(248,245,241,0.55)" }}
          >
            Scroll
          </span>
          <span className="relative h-10 w-px overflow-hidden" style={{ background: "rgba(248,245,241,0.15)" }}>
            <span
              className="absolute inset-x-0 top-0 h-4 animate-pulse"
              style={{ background: "#B5482A" }}
            />
          </span>
        </div>
      </div>
    </section>
  );
}
