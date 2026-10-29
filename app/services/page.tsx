import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { FullSet } from "@/components/FullSet";
import { RequestButton } from "@/components/RequestButton";
import { blurbs, families, services } from "@/data/services";

export const metadata = { title: "Services & tarifs — PYRA", description: "Identité visuelle, design social, Reels : livrables, prix, prix de lancement et délais.", alternates: { canonical: "/services" } };
const glyph: Record<string, string> = { "logo": "P_", "logo-mini-kit": "Aa", "full-identity": "P·Aa", "instagram-kit": "@", "post": "01", "pack-9-posts": "9×", "poster": "A3", "menu": "MENU", "reel": "▶", "pack-4-reels": "4×▶", "monthly": "30J" };
const tone: Record<string, string> = { brand: "bg-brick text-ink", social: "bg-olive text-ink", motion: "bg-plum text-paper" };
const conditions = ["Acompte de 50 % pour démarrer, solde avant la remise des fichiers finaux", "Deux tours de révisions généralement inclus ; tour supplémentaire : 1 000 DZD", "Livraison express (+30 %) selon disponibilité, non garantie", "Paiement par BaridiMob, CCP ou virement"];

export default function ServicesPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <header className="mx-auto max-w-7xl px-5 pb-8 pt-10">
          <p className="label">Services & tarifs</p>
          <h1 className="h-display mt-3 text-6xl md:text-9xl">Not more design. <span className="text-rust">More point of view.</span></h1>
          <p className="mt-4 max-w-2xl text-lg">Chaque prestation indique ses livrables et son délai estimé. Pour connaître le tarif d'une prestation, demandez un devis. Seul le Full Set affiche ses prix : <strong>prix standard</strong> et <strong>prix de lancement</strong> (temporaire).</p>
          <ul className="mt-6 grid gap-x-6 gap-y-1 text-sm md:grid-cols-2">{conditions.map((c) => <li key={c} className="border-t border-ink py-2">{c}</li>)}</ul>
        </header>
        <FullSet />
        {families.map((f) => (
          <section key={f.id} id={f.id} className="mx-auto max-w-7xl scroll-mt-16 px-5 py-12">
            <h2 className="h-display text-5xl md:text-7xl">{f.name}</h2>
            <div className="mt-3 grid gap-2 md:grid-cols-2"><p><span className="label block">Pour qui</span>{f.forWho}</p><p><span className="label block">Problème résolu</span>{f.solves}</p></div>
            <ul className="mt-6">
              {services.filter((s) => f.ids.includes(s.id)).map((s) => (
                <li key={s.id} className="grid gap-4 border-t-2 border-ink py-6 md:grid-cols-12 md:items-center">
                  <div className={`h-display flex aspect-[16/7] items-end p-3 text-5xl md:col-span-2 md:aspect-[4/3] ${tone[f.id]}`} role="img" aria-label={`Visuel ${s.name}`}>{glyph[s.id]}</div>
                  <div className="md:col-span-5"><h3 className="h-display text-3xl">{s.name}</h3><p className="mt-1">{blurbs[s.id]}</p>
                    <p className="mt-2"><span className="label">Livrables</span><br />{s.includes}</p></div>
                  <p className="md:col-span-3"><span className="label block">Délai estimé</span><span className="text-lg font-medium">{s.delivery}</span></p>
                  <RequestButton serviceId={s.id} className="btn-primary md:col-span-2">Choisir cette prestation</RequestButton>
                </li>))}
            </ul>
          </section>))}
        <section className="mx-auto max-w-7xl px-5 pb-14">
          <div className="grid gap-4 border-t-2 border-ink pt-6 md:grid-cols-12 md:items-center">
            <div className="md:col-span-8"><h2 className="h-display text-4xl">Besoin d&apos;autre chose ?</h2><p className="mt-1">Pack sur mesure ou conseil pour choisir : décrivez votre besoin, nous préparons un devis adapté. Pas de prix affiché : il dépend de votre demande.</p></div>
            <div className="flex flex-col gap-3 sm:flex-row md:col-span-4 md:justify-end">
              <RequestButton serviceId="custom" className="btn-secondary">Pack sur mesure</RequestButton><RequestButton serviceId="advice" className="btn-secondary">Besoin de conseil</RequestButton></div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
