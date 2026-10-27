import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { FullSet } from "@/components/FullSet";
import { RequestButton } from "@/components/RequestButton";
import { blurbs, families, services } from "@/data/services";
import { fmt } from "@/data/site";

export const metadata = { title: "Services & tarifs — PYRA", description: "Identité visuelle, design social, Reels : prestations, livrables, prix et délais.", alternates: { canonical: "/services" } };
const glyph: Record<string, string> = { "logo": "P_", "logo-mini-kit": "Aa", "full-identity": "P·Aa", "instagram-kit": "@", "post": "01", "pack-9-posts": "9×", "poster": "A3", "menu": "MENU", "reel": "▶", "pack-4-reels": "4×▶", "monthly": "30J" };
const tone: Record<string, string> = { brand: "bg-brick text-ink", social: "bg-olive text-ink", motion: "bg-plum text-paper" };

export default function ServicesPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <header className="mx-auto max-w-7xl px-5 pb-8 pt-10">
          <p className="label">Services & tarifs</p>
          <h1 className="h-display mt-3 text-6xl md:text-9xl">Not more design. <span className="text-brick">More point of view.</span></h1>
          <p className="label mt-4">Prix de lancement temporaires, non permanents · acompte de 50 % pour démarrer</p>
        </header>
        <FullSet />
        {families.map((f) => (
          <section key={f.id} id={f.id} className="mx-auto max-w-7xl scroll-mt-16 px-5 py-12">
            <h2 className="h-display text-5xl md:text-7xl">{f.name}</h2><p className="mt-2 max-w-xl">{f.desc}</p>
            <ul className="mt-6">
              {services.filter((s) => f.ids.includes(s.id)).map((s) => (
                <li key={s.id} className="grid gap-4 border-t border-ink py-6 md:grid-cols-12 md:items-center">
                  <div className={`h-display flex aspect-[16/9] items-end p-3 text-5xl md:col-span-3 ${tone[f.id]}`} role="img" aria-label={`Visuel ${s.name}`}>{glyph[s.id]}</div>
                  <div className="md:col-span-4"><h3 className="h-display text-3xl">{s.name}</h3><p className="mt-1">{blurbs[s.id]}</p>
                    <p className="label mt-2">Livrables · <span className="normal-case tracking-normal">{s.includes}</span></p></div>
                  <p className="label md:col-span-2">Livraison<br />{s.delivery}</p>
                  <p className="md:col-span-1"><span className="label block line-through">{fmt(s.standard)}</span><span className="h-display text-2xl text-brick">{fmt(s.launch)}</span></p>
                  <RequestButton serviceId={s.id} className="label bg-ink px-3 py-3 text-center text-paper hover:bg-brick md:col-span-2">Choisir cette prestation</RequestButton>
                </li>))}
            </ul>
          </section>))}
      </main>
      <Footer />
    </>
  );
}
