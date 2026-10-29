import { site } from "@/data/site";
import { ContactForm } from "./ContactForm";
import { GoogleFormCta } from "./GoogleFormCta";
import { SelectedService } from "./SelectedService";

// Un seul point de bascule : NEXT_PUBLIC_CONTACT_MODE=custom réactive le formulaire intégré (Apps Script/Formspree).
export function ContactSection() {
  return site.contactMode === "custom" ? <ContactForm /> : (<><SelectedService /><GoogleFormCta /></>);
}
