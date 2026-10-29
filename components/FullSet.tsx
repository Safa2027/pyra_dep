import { fullSet } from "@/data/services";
import { RequestButton } from "./RequestButton";

const stack = [["Identité", "bg-paper text-ink", "-rotate-3"], ["9 posts", "bg-brick text-ink", "rotate-2"], ["Affiche", "bg-olive text-ink", "-rotate-1"], ["Kit Canva", "bg-plum text-paper", "rotate-3"]];
export function FullSet() {
  return (
    <section id="full-set" className="relative scroll-mt-16 overflow-hidden bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-5 py-14">
        <p className="label">03 — Flagship offer</p>
        <h2 className="h-display mt-2 text-[22vw] md:text-[14vw]"><span className="text-brick">The Full Set</span></h2>
        <div className="mt-6 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-lg">Une identité cohérente et des fichiers modifiables que vous utilisez vous-même, plutôt que des créations déconnectées les unes des autres.</p>
            <p className="label mt-2">Livraison estimée · {fullSet.delivery}</p>
            <RequestButton serviceId={fullSet.id} className="btn-primary-dark mt-6">Choisir le Full Set ↗</RequestButton>
          </div>
          <div className="relative grid min-h-64 grid-cols-2 gap-3 md:col-span-4" aria-hidden>
            {stack.map(([t, c, r]) => <div key={t} className={`h-display flex items-end p-3 text-3xl shadow-none ${c} ${r}`}>{t}</div>)}</div>
          <ul className="label md:col-span-3 text-paper">{fullSet.includes.map((x) => <li key={x} className="border-t border-ink py-2">{x}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
