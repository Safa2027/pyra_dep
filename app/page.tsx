import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Work } from "@/components/Work";
import { Services } from "@/components/Services";
import { Process, Studio, Faq } from "@/components/Sections";
import { ContactCta } from "@/components/ContactCta";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (<><Nav /><main id="main"><Hero /><Work /><Services /><Process /><Studio /><Faq /><ContactCta /></main><Footer /></>);
}
