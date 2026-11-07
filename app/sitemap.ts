import { site } from "@/data/site";
export default function sitemap() {
  return [{ url: site.url, lastModified: new Date() }, { url: `${site.url}/services`, lastModified: new Date() }, { url: `${site.url}/contact`, lastModified: new Date() }, { url: `${site.url}/faq`, lastModified: new Date() }];
}
