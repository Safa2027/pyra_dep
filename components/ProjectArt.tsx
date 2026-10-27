import type { Project } from "@/data/projects";

// Composition art-directée (logo, palette, typo, affiche, posts) générée depuis les données du projet.
export function ProjectArt({ p }: { p: Project }) {
  const [bg, fg, ac] = p.colors;
  const dark = "bg-ink text-paper", light = "bg-paper text-ink";
  return (
    <div className="grid aspect-[4/3] grid-cols-6 grid-rows-4 gap-2 p-3 md:p-4" style={{ background: bg }} role="img"
      aria-label={`Aperçu du concept ${p.title} : logo, palette, typographie, affiche et posts`}>
      <div className="col-span-3 row-span-2 flex items-center justify-center p-2 text-center" style={{ background: fg }}>
        <span className="h-display text-[7vw] md:text-4xl lg:text-5xl" style={{ color: bg }}>{p.title}</span></div>
      <div className="col-span-1 row-span-2 flex flex-col gap-2">{p.palette.map((c) => <span key={c} className="flex-1 ring-1 ring-ink/30" style={{ background: c }} />)}</div>
      <div className={`col-span-2 row-span-2 flex flex-col justify-between p-2 ${light}`} style={{ borderTop: `6px solid ${ac}` }}>
        <span className="label text-[8px]">Affiche</span><span className="h-display text-[6vw] md:text-3xl">{p.industry}</span></div>
      <div className={`col-span-2 row-span-2 flex flex-col justify-between p-2 ${light}`}>
        <span className="h-display text-[10vw] leading-none md:text-6xl">Aa</span><span className="label text-[8px]">{p.fonts[0]}</span></div>
      <div className={`col-span-2 row-span-2 flex flex-col justify-between p-2 ${dark}`} style={{ borderLeft: `6px solid ${ac}` }}>
        <span className="label text-[8px]">Post 01</span><span className="h-display text-[5vw] md:text-2xl">{p.blurb.split(" ").slice(0, 4).join(" ")}</span></div>
      <div className={`col-span-2 row-span-2 flex flex-col justify-between p-2 ${dark}`}>
        <span className="label text-[8px]">Story</span><span className="label text-[8px]" style={{ color: fg }}>{p.mockups[1]}</span></div>
    </div>
  );
}
