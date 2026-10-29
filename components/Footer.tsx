import Link from "next/link";
import { site } from "@/data/site";
import { Logo } from "./Logo";

const links = [["Accueil", "/"], ["Projets", "/#work"], ["Services", "/services"], ["Contact", "/contact"]];

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-5 py-8">
        <div className="grid gap-6 md:grid-cols-12 md:items-start">
          <div className="md:col-span-4">
            <Logo variant="paper" className="h-8 w-auto" />
            <p className="mt-2 max-w-xs text-sm">Identités visuelles, réseaux sociaux et Reels pour les marques qui veulent se démarquer.</p>
          </div>
          <nav aria-label="Pied de page" className="md:col-span-3">
            <ul className="grid grid-cols-2 gap-x-4">{links.map(([l, h]) => <li key={h}><Link href={h} className="inline-flex min-h-11 items-center text-sm hover:underline">{l}</Link></li>)}</ul>
          </nav>
          <ul className="md:col-span-3">
            <li><a href={site.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm hover:underline">Instagram {site.instagramHandle}<span className="sr-only"> (nouvel onglet)</span></a></li>
            <li><a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm hover:underline">WhatsApp {site.phone}<span className="sr-only"> (nouvel onglet)</span></a></li>
          </ul>
          <div className="md:col-span-2"><Link href="/contact" className="btn-primary-dark w-full">Démarrer un projet</Link></div>
        </div>
        <p className="label mt-4 border-t border-paper/30 pt-3">© {new Date().getFullYear()} PYRA</p>
      </div>
    </footer>
  );
}
