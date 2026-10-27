import { site } from "@/data/site";
import { projects } from "@/data/projects";
export default function sitemap() {
  return [{ url: site.url, lastModified: new Date() }, { url: `${site.url}/services`, lastModified: new Date() }, { url: `${site.url}/contact`, lastModified: new Date() }, { url: `${site.url}/faq`, lastModified: new Date() }, ...projects.map((p) => ({ url: `${site.url}/work/${p.slug}`, lastModified: new Date() }))];
}
