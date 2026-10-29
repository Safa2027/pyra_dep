"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { projects } from "@/data/projects";
import { Cover } from "./Cover";

const SPEED = 22; // px/s : lent et fluide
const COPIES = [0, 1, 2]; // 3 copies pour boucler sans saut ; la copie du milieu est la « vraie »

export function Work() {
  const ref = useRef<HTMLUListElement>(null);
  const setW = useRef(0); // largeur d'une série de projets
  const hold = useRef({ hover: false, focus: false, touch: false });
  const [playing, setPlaying] = useState(false);
  const [i, setI] = useState(0);
  const n = projects.length;

  useEffect(() => {
    const el = ref.current!;
    const measure = () => { setW.current = (el.children[n] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft; };
    measure(); el.scrollLeft = setW.current;
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 767px)").matches); // pas d'autoplay sur mobile
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [n]);

  useEffect(() => {
    if (!playing) return;
    const el = ref.current!; let raf = 0, last = performance.now(), pos = el.scrollLeft;
    const tick = (t: number) => {
      const dt = Math.min(0.1, (t - last) / 1000); last = t;
      if (Object.values(hold.current).some(Boolean)) pos = el.scrollLeft;
      else { pos += SPEED * dt; if (pos >= 2 * setW.current) pos -= setW.current; el.scrollLeft = pos; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const onScroll = () => {
    const el = ref.current!, w = setW.current; if (!w) return;
    if (el.scrollLeft >= 2 * w) el.scrollLeft -= w; else if (el.scrollLeft < 0.5 * w) el.scrollLeft += w;
    const step = (el.children[1] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft;
    setI(Math.round(((((el.scrollLeft - w) % w) + w) % w) / step) % n);
  };
  const go = (d: number) => {
    const el = ref.current!; setPlaying(false);
    const step = (el.children[1] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: d * step, behavior: reduce ? "auto" : "smooth" });
  };
  const set = (k: "hover" | "focus" | "touch", v: boolean) => { hold.current[k] = v; };
  const btn = "flex h-12 w-12 items-center justify-center border-2 border-ink hover:bg-ink hover:text-paper";

  return (
    <section id="work" className="py-14">
      <div className="mx-auto max-w-7xl px-5">
        <p className="label">01 — Projets</p>
        <h2 className="h-display mt-3 text-5xl md:text-8xl">Good ideas deserve better design.</h2>
        <p className="mt-3 max-w-xl text-lg">Cinq projets concept qui montrent ce que PYRA peut créer : identités, packaging, réseaux sociaux et affiches. Ce ne sont pas des commandes de clients.</p>
        <div className="mt-6 flex items-center gap-3">
          <button onClick={() => go(-1)} aria-label="Projet précédent" className={btn}><ArrowLeft size={18} /></button>
          <button onClick={() => go(1)} aria-label="Projet suivant" className={btn}><ArrowRight size={18} /></button>
          <button onClick={() => setPlaying(!playing)} aria-label={playing ? "Mettre en pause le défilement automatique" : "Lancer le défilement automatique"} className={btn}>{playing ? <Pause size={18} /> : <Play size={18} />}</button>
          <span className="label" aria-live="off">{String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
          <div className="h-px flex-1 bg-ink/30" aria-hidden><div className="h-0.5 bg-brick transition-all" style={{ width: `${((i + 1) / n) * 100}%` }} /></div>
        </div>
      </div>
      <ul ref={ref} onScroll={onScroll} tabIndex={0} aria-label="Galerie de projets concept, défilement horizontal, flèches gauche et droite pour naviguer"
        onMouseEnter={() => set("hover", true)} onMouseLeave={() => set("hover", false)}
        onFocus={() => set("focus", true)} onBlur={() => set("focus", false)}
        onTouchStart={() => set("touch", true)} onTouchEnd={() => setTimeout(() => set("touch", false), 4000)}
        onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); go(1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); } }}
        className="mt-6 flex gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:px-[max(1.25rem,calc((100vw-80rem)/2+1.25rem))]">
        {COPIES.flatMap((c) => projects.map((p) => (
          <li key={`${c}-${p.slug}`} aria-hidden={c !== 1 || undefined} className="w-[78vw] shrink-0 md:w-[30vw] md:max-w-md">
            <Link href={`/work/${p.slug}`} tabIndex={c === 1 ? 0 : -1} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden"><Cover p={p} sizes="(min-width: 768px) 30vw, 78vw" />
                <span aria-hidden className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center bg-ink text-2xl text-paper transition group-hover:bg-brick">+</span></div>
              <div className="mt-3 flex items-baseline justify-between gap-3 border-t border-ink pt-2"><h3 className="h-display text-3xl">{p.title}</h3><span className="label text-right">{p.industry}</span></div>
              <p className="label mt-1">Concept project · Ouvrir l&apos;étude de cas</p>
            </Link>
          </li>)))}
      </ul>
    </section>
  );
}
