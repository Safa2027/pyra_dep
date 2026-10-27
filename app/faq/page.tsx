import { Nav } from "@/components/Nav";
import { Faq } from "@/components/Sections";
import { Footer } from "@/components/Footer";
export const metadata = { title: "FAQ — PYRA", description: "Prix, délais, paiements et révisions : toutes les réponses." };
export default function FaqPage() { return (<><Nav /><main id="main"><Faq all /></main><Footer /></>); }
