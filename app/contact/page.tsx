import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ContactSection } from "@/components/ContactSection";
import { site } from "@/data/site";

export const metadata = { title: "Démarrer un projet — PYRA", description: "Décrivez votre projet : nous revenons vers vous avec un devis.", alternates: { canonical: "/contact" } };
export default function ContactPage() {
  return (
    <>
      <Nav />
      <main id="main" className="mx-auto max-w-7xl px-5 py-12">
        <p className="label">Contact</p>
        <h1 className="h-display mt-3 text-6xl md:text-9xl">Démarrer <span className="text-rust">un projet</span></h1>
        <p className="mt-4 max-w-xl text-lg">Parlez-nous de votre idée. Nous vous répondrons pour discuter de vos besoins et préparer un devis.</p>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          <aside className="space-y-6">
            <ul className="label space-y-1">
              <li><a className="inline-flex min-h-11 items-center hover:text-rust" href={site.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp {site.phone}</a></li>
              <li><a className="inline-flex min-h-11 items-center hover:text-rust" href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram {site.instagramHandle}</a></li>
              <li><a className="inline-flex min-h-11 items-center break-all hover:text-rust" href={`mailto:${site.email}`}>{site.email}</a></li></ul>
                        <ol className="border-t border-ink">{["Vous remplissez le formulaire", "Nous vous répondons avec un devis", "Un acompte de 50 % démarre le projet"].map((t, k) => (
              <li key={t} className="flex gap-3 border-b border-ink py-3"><span className="label text-rust">0{k + 1}</span>{t}</li>))}</ol>
          </aside>
          <div className="md:col-span-2"><ContactSection /></div>
        </div>
      </main>
      <Footer />
    </>
  );
}
