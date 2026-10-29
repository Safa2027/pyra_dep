import Link from "next/link";
export function ContactCta() {
  return (
    <section id="contact" className="bg-ink text-paper">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-14 md:flex-row md:items-end md:justify-between">
        <div><h2 className="h-display text-5xl md:text-8xl">Got an idea? <span className="text-brick">Give it a point of view.</span></h2>
          <p className="mt-3 max-w-md">Décrivez votre projet en 3 étapes ; nous revenons vers vous avec un devis.</p></div>
        <Link href="/contact" className="btn-primary-dark md:shrink-0">Démarrer un projet ↗</Link>
      </div>
    </section>
  );
}
