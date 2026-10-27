import Link from "next/link";
import { fullSet } from "@/data/services";
import { fmt } from "@/data/site";
import { RequestButton } from "./RequestButton";

const stack = [["Identité", "bg-ink text-paper", "-rotate-3"], ["9 posts", "bg-paper text-ink", "rotate-2"], ["Affiche", "bg-olive text-ink", "-rotate-1"], ["Kit Canva", "bg-plum text-paper", "rotate-3"]];
export function FullSet() {
  return (
    <section id="full-set" className="relative scroll-mt-16 overflow-hidden bg-brick text-ink grain">
      <div className="mx-auto max-w-7xl px-5 py-14">
        <p className="label">03 — Flagship offer</p>
        <h2 className="h-display mt-2 text-[22vw] md:text-[14vw]">The Full <span className="text-paper">Set</span></h2>
        <div className="mt-6 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-lg">Une identité cohérente et des fichiers modifiables que vous utilisez vous-même, plutôt que des créations déconnectées les unes des autres.</p>
            <p className="mt-5"><span className="label line-through">{fmt(fullSet.standard)}</span><br /><span className="h-display text-6xl">{fmt(fullSet.launch)}</span></p>
            <p className="label mt-1">Prix de lancement temporaire · livraison {fullSet.delivery}</p>
            <RequestButton serviceId={fullSet.id} className="label mt-6 inline-block bg-ink px-8 py-4 text-paper hover:bg-forest">Choisir le Full Set ↗</RequestButton>
          </div>
          <div className="relative grid min-h-64 grid-cols-2 gap-3 md:col-span-4" aria-hidden>
            {stack.map(([t, c, r]) => <div key={t} className={`h-display flex items-end p-3 text-3xl shadow-none ${c} ${r}`}>{t}</div>)}</div>
          <ul className="label md:col-span-3">{fullSet.includes.map((x) => <li key={x} className="border-t border-ink py-2">{x}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

export function FullSetTeaser() {
  return (
    <section className="bg-brick text-ink">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-10 md:flex-row md:items-end md:justify-between">
        <div><p className="label">03 — Flagship offer</p><h2 className="h-display text-[18vw] md:text-[9vw]">The Full <span className="text-paper">Set</span></h2></div>
        <div className="md:max-w-sm"><p>Identité, neuf posts, affiche et kit Canva : un ensemble cohérent.</p>
          <p className="mt-2"><span className="label line-through">{fmt(fullSet.standard)}</span> <span className="h-display text-4xl">{fmt(fullSet.launch)}</span> <span className="label">lancement</span></p>
          <Link href="/services#full-set" className="label mt-4 inline-block bg-ink px-6 py-4 text-paper hover:bg-forest">Découvrir le Full Set →</Link></div>
      </div>
    </section>
  );
}
