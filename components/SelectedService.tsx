"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { serviceOptions } from "@/data/services";

function Inner() {
  const id = useSearchParams().get("service");
  const s = serviceOptions.find((o) => o.id === id);
  if (!s) return null;
  return <p className="mb-5 border-l-4 border-ink bg-white/40 p-3" role="status">Prestation choisie : <strong>{s.name}</strong>. Pensez à l&apos;indiquer dans le formulaire.</p>;
}
export function SelectedService() { return <Suspense fallback={null}><Inner /></Suspense>; }
