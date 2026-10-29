import { faq } from "@/data/faq";
const steps = [
  ["Discover", "Découvrir", "Nous comprenons votre activité, votre public, vos objectifs et le problème visuel à résoudre."],
  ["Direct", "Cadrer", "Nous définissons la direction créative : références, typographie et système visuel."],
  ["Design", "Créer", "Nous créons et affinons l'identité et les livrables demandés, avec vos retours."],
  ["Deliver", "Livrer", "Vous recevez les fichiers finaux et les éléments modifiables inclus dans votre pack."],
];
export function Process() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-14">
      <p className="label">04 — Méthode</p>
      <h2 className="h-display mt-3 text-5xl md:text-8xl">From a rough idea to a recognizable brand.</h2>
      <p className="mt-4 max-w-xl text-lg">Quatre étapes, toujours dans le même ordre. Les délais exacts sont indiqués sur chaque prestation.</p>
      <ol className="mt-10 grid border-l-2 border-ink md:grid-cols-4 md:gap-6 md:border-l-0 md:border-t-2">
        {steps.map(([t, fr, d], i) => (
          <li key={t} className="relative pb-8 pl-6 md:pb-0 md:pl-0 md:pt-6">
            <span className="absolute -left-[13px] top-0 flex h-6 w-6 items-center justify-center bg-ink font-mono text-[11px] text-paper md:-top-[13px] md:left-0" aria-hidden>{i + 1}</span>
            <p className="label">Étape {i + 1} sur 4</p>
            <h3 className="h-display mt-1 text-4xl">{t}</h3><p className="label text-rust">{fr}</p>
            <p className="mt-2">{d}</p>
          </li>))}
      </ol>
    </section>
  );
}
export function Studio() {
  const blocks = [
    ["Ce que nous faisons", "Identités visuelles, contenus pour les réseaux sociaux et Reels."],
    ["Notre approche", "Une idée claire, un style cohérent, des détails soignés."],
    ["Avec vous", "Un échange direct, des étapes claires, des fichiers modifiables."],
  ];
  return (
    <section id="studio" className="bg-forest text-paper">
      <div className="mx-auto max-w-7xl px-5 py-12">
        <p className="label">05 — Studio</p>
        <h2 className="h-display mt-3 text-5xl md:text-7xl">Small studio. <span className="text-olive">Strong opinions.</span></h2>
        <p className="mt-3 max-w-xl text-lg">PYRA est un studio de design basé en Algérie, pour les marques qui veulent une identité distinctive.</p>
        <dl className="mt-6 grid gap-0 md:grid-cols-3 md:gap-6">
          {blocks.map(([t, d]) => (<div key={t} className="border-t border-paper/40 py-3"><dt className="label text-olive">{t}</dt><dd className="mt-1">{d}</dd></div>))}
        </dl>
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
          <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-medium">{f.q}<span className="text-rust transition group-open:rotate-45" aria-hidden>+</span></summary>
          <p className="mt-3 max-w-2xl">{!all && f.homeA ? f.homeA : f.a}</p>
        </details>))}</div>
      {!all && <a href="/faq" className="label mt-6 inline-block underline hover:text-rust">Toutes les questions →</a>}
    </section>
  );
}
