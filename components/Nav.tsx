"use client";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/data/site";
import { Logo } from "./Logo";

export function Nav() {
  const [open, setOpen] = useState(false);
  useEffect(() => { const h = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false); window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h); }, []);
  return (
    <header className="sticky top-0 z-50 border-b border-ink/20 bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
        <a href="/" aria-label="PYRA, accueil"><Logo className="h-8 w-auto" priority /></a>
        <nav aria-label="Principale" className="hidden items-center gap-8 md:flex">
          {site.nav.map((n) => <a key={n.href} href={n.href} className="label hover:text-brick">{n.label}</a>)}
          <a href="/contact" className="label bg-ink px-4 py-3 text-paper transition hover:bg-brick">Démarrer un projet ↗</a>
        </nav>
        <button className="md:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-ink/20 bg-ink px-5 py-6 text-paper md:hidden">
          {site.nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="h-display block py-2 text-4xl hover:text-brick">{n.label}</a>
          ))}
          <a href="/contact" onClick={() => setOpen(false)} className="label mt-4 block bg-brick px-4 py-4 text-center text-ink">Démarrer un projet ↗</a>
        </nav>
      )}
    </header>
  );
}
