import { isFormUrl, site } from "@/data/site";

// Solution de contact temporaire : ouvre le Google Form dans un nouvel onglet.
// Aucun état « envoyé » n'est affiché ici : la demande n'existe qu'une fois le Google Form validé par le visiteur.
export function GoogleFormCta() {
  if (!isFormUrl(site.googleFormUrl)) {
    return (
      <div role="note" className="border-2 border-ink p-4">
        <p className="font-medium">Le formulaire en ligne est momentanément indisponible.</p>
        <p className="mt-1">Écrivez-nous directement : <a className="font-bold underline" href={site.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp {site.phone}</a> ou <a className="font-bold underline" href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </div>
    );
  }
  return (
    <div>
      <p className="text-lg">Pour décrire votre projet, remplissez notre formulaire de demande. Il s&apos;ouvre dans un nouvel onglet : le site PYRA reste ouvert.</p>
      <a href={site.googleFormUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-5 w-full sm:w-auto">Remplir le formulaire ↗<span className="sr-only"> (nouvel onglet, Google Forms)</span></a>
      <p className="mt-3 text-sm">Le formulaire est hébergé par Google Forms : son apparence est celle de Google, pas celle du site. Votre demande n&apos;est envoyée qu&apos;après avoir validé le formulaire dans cet onglet. Un souci ? Écrivez-nous sur <a className="underline" href={site.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>.</p>
    </div>
  );
}
