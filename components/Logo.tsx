import Image from "next/image";
// Logo officiel PYRA (recadré depuis LOGO.png, fond transparent).
export function Logo({ variant = "ink", className = "h-8 w-auto", priority = false }: { variant?: "ink" | "paper"; className?: string; priority?: boolean }) {
  return <Image src={`/brand/pyra-logo-${variant}.png`} alt="PYRA" width={1200} height={408} priority={priority} className={className} />;
}
