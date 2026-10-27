import { faq } from "@/data/faq";
const steps = [
  ["Discover", "Comprendre l'activité, le public, les objectifs et le problème visuel."],
  ["Direct", "Définir la direction créative, les références, la typographie et le système visuel."],
  ["Design", "Créer et affiner l'identité et les livrables demandés."],
  ["Deliver", "Remettre les fichiers finaux et les assets modifiables inclus dans le pack choisi."],
];
export function Process() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-14">
      <p className="label">04 — Process</p>
      <h2 className="h-display mt-3 text-5xl md:text-8xl">From a rough idea to a recognizable brand.</h2>
      <ol className="mt-12">{steps.map(([t, d], i) => (
        <li key={t} className="grid gap-2 border-t border-ink py-6 md:grid-cols-12">
          <span className="h-display text-6xl text-brick md:col-span-2">0{i + 1}</span>
          <h3 className="h-display text-4xl md:col-span-4">{t}</h3><p className="md:col-span-6">{d}</p>
        </li>))}</ol>
    </section>
  );
}
export function Studio() {
  const pts = ["Direction créative réfléchie", "Systèmes visuels cohérents", "Communication claire", "Livrables pratiques et modifiables", "Chaque fichier final relu par un humain"];
  return (
    <section id="studio" className="bg-forest text-paper">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-2">
        <div><p className="label">05 — Studio</p><h2 className="h-display mt-3 text-5xl md:text-7xl">Small studio. <span className="text-olive">Strong opinions.</span></h2></div>
        <div><p className="text-lg">PYRA est un studio créatif indépendant qui travaille avec les entreprises qui veulent une identité distinctive.</p>
          <ul className="mt-6">{pts.map((p) => <li key={p} className="label border-t border-paper/30 py-3">{p}</li>)}</ul></div>
      </div>
    </section>
  );
}
export function Faq({ all = false }: { all?: boolean }) {
  const items = all ? faq : faq.filter((f) => f.home);
  return (
    <section id="faq" className="mx-auto max-w-4xl px-5 py-14">
      <p className="label">06 — FAQ</p><h2 className="h-display mt-3 text-5xl md:text-7xl">Questions fréquentes</h2>
      <div className="mt-8">{items.map((f) => (
        <details key={f.q} className="group border-t border-ink py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-medium">{f.q}<span className="text-brick transition group-open:rotate-45" aria-hidden>+</span></summary>
          <p className="mt-3 max-w-2xl">{f.a}</p>
        </details>))}</div>
      {!all && <a href="/faq" className="label mt-6 inline-block underline hover:text-brick">Toutes les questions →</a>}
    </section>
  );
}
