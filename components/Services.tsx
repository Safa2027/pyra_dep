import Link from "next/link";
import { families } from "@/data/services";

// Visuels carrés de taille fixe (ils remplissent leur conteneur) : identiques sur mobile et desktop.
const Preview = ({ id }: { id: string }) => id === "brand" ? (
  <div className="flex h-full w-full gap-1" aria-hidden><span className="h-display flex flex-1 items-center justify-center bg-brick text-5xl text-ink">P</span>
    <span className="flex w-4 flex-col gap-1"><i className="flex-1 bg-olive" /><i className="flex-1 bg-forest" /><i className="flex-1 bg-plum" /></span></div>
) : id === "social" ? (
  <div className="grid h-full w-full grid-cols-2 grid-rows-2 gap-1" aria-hidden>{["bg-paper", "bg-brick", "bg-olive", "bg-plum text-paper"].map((c, k) => <span key={k} className={`h-display flex items-end p-1 text-sm text-ink ${c}`}>0{k + 1}</span>)}</div>
) : (
  <div className="flex h-full w-full flex-col items-center justify-center gap-1 bg-plum text-paper" aria-hidden><span className="text-3xl">▶</span><span className="label">9:16</span></div>
);

// Accueil : trois familles, sans aucun prix. Le détail et les tarifs sont sur /services.
export function Services() {
  return (
    <section id="services" className="bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-5 py-12">
        <p className="label">02 — Services</p>
        <h2 className="h-display mt-3 text-5xl md:text-8xl">Not more design. <span className="text-brick">More point of view.</span></h2>
        <ul className="mt-8">
          {families.map((f, k) => (
            <li key={f.id} className="grid grid-cols-[6rem_minmax(0,1fr)] items-center gap-4 border-t border-paper/40 py-5 md:grid-cols-[3rem_8rem_minmax(0,1fr)] md:gap-6">
              <span className="label hidden text-olive md:block">0{k + 1}</span>
              <div className="aspect-square w-24 md:w-32"><Preview id={f.id} /></div>
              <div className="min-w-0"><span className="label text-olive md:hidden">0{k + 1}</span>
                <h3 className="h-display break-words text-3xl md:text-4xl">{f.name}</h3><p className="mt-1 break-words text-sm md:text-base">{f.desc}</p></div>
            </li>))}
        </ul>
        <Link href="/services" className="btn-primary-dark mt-4 w-full sm:w-auto">Découvrir nos services</Link>
      </div>
    </section>
  );
}
