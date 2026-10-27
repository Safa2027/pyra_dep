import Link from "next/link";
import { families, startingPrice } from "@/data/services";
import { fmt } from "@/data/site";

const Preview = ({ id }: { id: string }) => id === "brand" ? (
  <div className="flex h-16 w-28 gap-1" aria-hidden><span className="h-display flex flex-1 items-center justify-center bg-brick text-3xl text-ink">P</span>
    <span className="flex w-4 flex-col gap-1"><i className="flex-1 bg-olive" /><i className="flex-1 bg-forest" /><i className="flex-1 bg-plum" /></span></div>
) : id === "social" ? (
  <div className="flex h-16 w-28 gap-1" aria-hidden>{["bg-paper", "bg-brick", "bg-olive"].map((c, k) => <span key={k} className={`h-display flex flex-1 items-end p-1 text-lg text-ink ${c}`}>0{k + 1}</span>)}</div>
) : (
  <div className="flex h-16 w-28 items-center gap-2" aria-hidden><span className="flex h-16 w-9 items-center justify-center bg-plum text-paper">▶</span><span className="label text-paper/70">9:16 · 30 s</span></div>
);

export function Services() {
  return (
    <section id="services" className="bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-5 py-14">
        <p className="label">02 — Services</p>
        <h2 className="h-display mt-3 text-5xl md:text-8xl">Not more design. <span className="text-brick">More point of view.</span></h2>
        <div className="mt-10">
          {families.map((f, k) => (
            <div key={f.id} className="grid items-center gap-4 border-t border-paper/30 py-6 md:grid-cols-12">
              <span className="label text-olive md:col-span-1">0{k + 1}</span>
              <div className="md:col-span-5"><h3 className="h-display text-4xl">{f.name}</h3><p className="mt-1 text-paper/80">{f.desc}</p></div>
              <div className="md:col-span-2"><Preview id={f.id} /></div>
              <p className="md:col-span-2"><span className="label block text-paper/60">À partir de</span><span className="h-display text-3xl text-olive">{fmt(startingPrice(f.ids))}</span></p>
              <Link href={`/services#${f.id}`} className="label border border-paper px-4 py-3 text-center hover:bg-brick md:col-span-2">Découvrir tous les services</Link>
            </div>))}
        </div>
        <p className="label mt-4 text-paper/70">Prix de lancement temporaires, non permanents.</p>
      </div>
    </section>
  );
}
