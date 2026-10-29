"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Logo } from "./Logo";

export function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-10 pt-6 md:pt-10">
      <div className="label flex justify-between"><span>Design studio</span><span>Algeria · 2026</span></div>
      <Logo className="mt-4 h-auto w-full max-w-5xl" priority />
      <div className="mt-3 h-2 w-full bg-brick md:h-3" aria-hidden />
      <div className="mt-8 grid gap-8 md:grid-cols-12">
        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="h-display text-[13vw] md:col-span-7 md:text-[5.5vw]">Make the familiar feel unfamiliar.</motion.h1>
        <div className="md:col-span-5">
          <p className="text-lg">Identité visuelle, contenus pour réseaux sociaux (posts, affiches, menus) et montage de Reels pour les marques qui veulent se démarquer.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="btn-primary">Démarrer un projet</Link>
            <Link href="/services" className="btn-secondary">Voir les services</Link>
          </div>
          <a href="#work" className="link mt-2">Découvrir nos projets ↓</a>
        </div>
      </div>
    </section>
  );
}
