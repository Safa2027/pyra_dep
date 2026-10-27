import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { serviceHref } from "@/data/services";
import { Cover } from "@/components/Cover";
import { ProjectArt } from "@/components/ProjectArt";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const similar: Record<string, string> = { cafe: "menu", boutique: "full-identity", waqar: "pack-9-posts", aura: "logo-mini-kit", fitness: "poster" };
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));
export function generateMetadata({ params }: { params: { slug: string } }) {
  const p = projects.find((x) => x.slug === params.slug);
  return p ? { title: `${p.title} — Concept project | PYRA`, description: p.summary } : {};
}
const H = ({ children }: { children: React.ReactNode }) => <h2 className="label mb-2 mt-12">{children}</h2>;

export default function Project({ params }: { params: { slug: string } }) {
  const p = projects.find((x) => x.slug === params.slug);
  if (!p) notFound();
  const [bg, fg] = p.colors;
  return (
    <>
      <Nav />
      <main id="main" className="mx-auto max-w-7xl px-5 py-8">
        <Link href="/#work" className="label hover:text-brick">← Retour au portfolio</Link>
        <div className="relative mt-4 aspect-[4/3] overflow-hidden md:aspect-[21/9]"><Cover p={p} sizes="100vw" priority /></div>
        {p.provisional && <p className="label mt-2 text-brick">Visuel de référence provisoire, non réalisé par PYRA : à remplacer avant publication.</p>}
        <p className="label mt-8">Concept project · {p.industry}</p>
        <h1 className="h-display mt-2 text-7xl md:text-[10vw]">{p.title}</h1>
        <p className="mt-3 max-w-2xl text-xl">{p.summary}</p>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div><h2 className="label">Objectif</h2><p className="mt-2 text-lg">{p.objective}</p></div>
          <div><h2 className="label">Problème</h2><p className="mt-2 text-lg">{p.problem}</p></div>
        </div>
        <H>Direction artistique</H><p className="max-w-2xl text-lg">{p.direction}</p>
        {p.board ? (<>
          <H>Logo, variantes et applications</H>
          <Image src={p.board} alt={`Planche de marque ${p.title} : logo, variantes, applications`} width={736} height={1100} sizes="(min-width: 768px) 672px, 100vw" className="h-auto w-full max-w-2xl" />
        </>) : (<>
          <H>Logo et variantes</H>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4">{[[bg, fg], [fg, bg], ["#E7D8C4", "#252522"], ["#252522", "#E7D8C4"]].map(([b, c], k) => (
            <div key={k} className="h-display flex aspect-[3/2] items-center justify-center p-2 text-center text-3xl ring-1 ring-ink/20" style={{ background: b, color: c }}>{p.title}</div>))}</div>
          <H>Applications</H><ProjectArt p={p} />
        </>)}
        <H>Palette</H>
        <div className="flex flex-wrap gap-2">{p.palette.map((c) => <span key={c} className="flex h-20 w-20 items-end p-1 font-mono text-[9px] ring-1 ring-ink/30" style={{ background: c, color: "#888" }}><span className="bg-paper/80 px-0.5 text-ink">{c}</span></span>)}</div>
        <H>Typographies</H><p className="h-display text-4xl">{p.fonts[0]}</p><p className="label mt-1">{p.fonts.slice(1).join(" · ")}</p>
        <H>Livrables</H><p className="text-lg">{p.services.join(" · ")}</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href={serviceHref(similar[p.slug] ?? "full-set")} className="label bg-ink px-8 py-4 text-center text-paper hover:bg-brick">Démarrer un projet similaire ↗</Link>
          <Link href="/#work" className="label border border-ink px-8 py-4 text-center hover:bg-olive">Retour au portfolio</Link></div>
        <p className="label mt-8 text-brick">Concept project : projet fictif illustratif, non commandé par un client.</p>
      </main>
      <Footer />
    </>
  );
}
