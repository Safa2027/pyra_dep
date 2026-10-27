import Link from "next/link";
import { serviceHref } from "@/data/services";
export function RequestButton({ serviceId, className = "", children }: { serviceId: string; className?: string; children: React.ReactNode }) {
  return <Link href={serviceHref(serviceId)} className={className}>{children}</Link>;
}
