import Image from "next/image";
import type { Project } from "@/data/projects";
// Couverture : image du projet, ou composition typographique de secours. Le parent doit être `relative` avec un ratio.
export function Cover({ p, sizes, priority = false }: { p: Project; sizes: string; priority?: boolean }) {
  if (p.cover) return <Image src={p.cover} alt={`Couverture du concept ${p.title}`} fill sizes={sizes} priority={priority} className="object-cover" style={{ objectPosition: p.coverPos ?? "center" }} />;
  const [bg, fg, ac] = p.colors;
  return (
    <div className="absolute inset-0 flex flex-col justify-between p-5" style={{ background: bg }}>
      <span className="label" style={{ color: ac }}>Concept project</span>
      <span className="h-display text-6xl md:text-7xl" style={{ color: fg }}>{p.title}</span>
      <div className="h-3 w-1/3" style={{ background: ac }} />
    </div>
  );
}
