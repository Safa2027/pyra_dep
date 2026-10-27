"use client";
import { Logo } from "./Logo";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-10 pt-6 md:pt-10">
      <div className="label flex justify-between"><span>Independent design studio</span><span>Algeria · 2026</span></div>
      <Logo className="mt-4 h-auto w-full max-w-5xl" priority />
      <div className="mt-3 h-2 w-full bg-brick md:h-3" aria-hidden />
      <div className="mt-8 grid gap-8 md:grid-cols-12">
        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="h-display text-[13vw] md:col-span-8 md:text-[6vw]">Make the familiar feel unfamiliar.</motion.h1>
        <div className="md:col-span-4">
          <p className="text-lg">Des identités visuelles et des créations graphiques pensées pour les marques qui refusent de ressembler à tout le monde.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href="#work" className="label bg-ink px-6 py-4 text-center text-paper hover:bg-brick">Découvrir nos projets</a>
            <a href="/contact" className="label border border-ink px-6 py-4 text-center hover:bg-olive">Démarrer un projet</a>
          </div>
        </div>
      </div>
    </section>
  );
}
