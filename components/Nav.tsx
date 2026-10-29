"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/data/site";
import { Logo } from "./Logo";

export function Nav() {
  const [open, setOpen] = useState(false);
  useEffect(() => { const h = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false); window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h); }, []);
  return (
    <header className="sticky top-0 z-50 border-b border-ink/20 bg-paper">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
        <Link href="/" aria-label="PYRA, accueil"><Logo className="h-8 w-auto" priority /></Link>
        <nav aria-label="Principale" className="hidden items-center gap-6 md:flex">
          {site.nav.map((n) => <Link key={n.href} href={n.href} className="link no-underline hover:underline">{n.label}</Link>)}
          <Link href="/contact" className="btn-primary !min-h-11 !px-4">Démarrer un projet ↗</Link>
        </nav>
        <button className="-mr-2 flex h-12 w-12 items-center justify-center md:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-ink/20 bg-ink px-5 py-5 text-paper md:hidden">
          {site.nav.map((n) => <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="h-display block py-2 text-4xl">{n.label}</Link>)}
          <Link href="/contact" onClick={() => setOpen(false)} className="btn-primary-dark mt-4 w-full">Démarrer un projet ↗</Link>
        </nav>
      )}
    </header>
  );
}
