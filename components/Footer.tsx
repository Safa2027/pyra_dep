import { site } from "@/data/site";
import { Logo } from "./Logo";
export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-5 py-14">
        <Logo variant="paper" className="h-auto w-full max-w-4xl" />
        <p className="mt-2 text-brick">{site.tagline}</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <nav aria-label="Pied de page" className="label flex flex-wrap gap-4">
            <a href="/#work" className="hover:text-brick">Work</a><a href="/#services" className="hover:text-brick">Services</a>
            <a href="/#studio" className="hover:text-brick">Studio</a><a href="/contact" className="hover:text-brick">Contact</a></nav>
          <p className="label"><a href={site.instagram} className="hover:text-brick">Instagram ↗</a></p>
          <p className="label"><a href={`mailto:${site.email}`} className="hover:text-brick">{site.email}</a></p>
        </div>
        <div className="label mt-10 flex justify-between border-t border-paper/30 pt-4">
          <span>© {new Date().getFullYear()} PYRA</span><a href="/#main" className="hover:text-brick">Retour en haut ↑</a></div>
      </div>
    </footer>
  );
}
