"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { serviceOptions as options } from "@/data/services";
import { site } from "@/data/site";

type Errors = Partial<Record<string, string>>;
const inputCls = "w-full border border-ink bg-transparent px-3 py-3 focus:bg-white/40";

const data0 = (fd: FormData) => Object.fromEntries([...fd.entries()].filter(([k, x]) => k !== "website" && typeof x === "string" && x)) as Record<string, string>;

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (<div><label htmlFor={id} className="label mb-1 block">{label}</label>{children}
    {error && <p id={`${id}-err`} role="alert" className="mt-1 text-sm text-brick">{error}</p>}</div>);
}

// Lit ?service=… (présélection) ; isolé dans Suspense pour que le formulaire reste rendu côté serveur.
function ParamSync({ onParam }: { onParam: (id: string) => void }) {
  const param = useSearchParams().get("service");
  useEffect(() => { if (param && options.some((o) => o.id === param)) onParam(param); }, [param, onParam]);
  return null;
}

export function ContactForm() {
  const [service, setService] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [mailto, setMailto] = useState("");
  const [status, setStatus] = useState<"idle" | "unconfigured" | "loading" | "success" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    if (fd.get("website")) return; // honeypot
    const v = (k: string) => String(fd.get(k) ?? "").trim();
    const err: Errors = {};
    if (!v("name")) err.name = "Indiquez votre nom.";
    if (!v("brand")) err.brand = "Indiquez votre marque ou activité.";
    if (!/^\S+@\S+\.\S+$/.test(v("email"))) err.email = "Saisissez une adresse e-mail valide.";
    if (!/^[+()\d\s.-]{8,20}$/.test(v("phone"))) err.phone = "Saisissez un numéro WhatsApp ou téléphone valide.";
    if (!service) err.service = "Choisissez un service.";
    if (v("message").length < 20) err.message = "Décrivez votre projet en quelques phrases (20 caractères minimum).";
    if (v("reference")) { try { new URL(v("reference")); } catch { err.reference = "Saisissez une URL complète (https://…)."; } }
    if (!fd.get("consent")) err.consent = "Votre accord est nécessaire pour vous contacter.";
    setErrors(err);
    if (Object.keys(err).length) return;
    if (!site.formEndpoint) {
      const body = Object.entries(data0(fd)).map(([k, x]) => `${k}: ${x}`).join("\n");
      setMailto(`mailto:${site.email}?subject=${encodeURIComponent("Demande de projet PYRA")}&body=${encodeURIComponent(body)}`);
      setStatus("unconfigured"); return;
    }
    setStatus("loading");
    try {
      const data = Object.fromEntries(fd.entries()) as Record<string, string>;
      data.serviceName = options.find((o) => o.id === service)?.name ?? "";
      let ok = false;
      if (site.formProvider === "appsscript") {
        // text/plain évite le préflight CORS ; Apps Script valide à nouveau côté serveur.
        const res = await fetch(site.formEndpoint, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(data) });
        ok = res.ok && (await res.json()).ok === true;
      } else {
        const res = await fetch(site.formEndpoint, { method: "POST", body: JSON.stringify(data), headers: { Accept: "application/json", "Content-Type": "application/json" } });
        ok = res.ok;
      }
      setStatus(ok ? "success" : "error");
      if (ok) { form.reset(); setService(""); }
    } catch { setStatus("error"); }
  }

  const a = (id: string) => ({ id, name: id, "aria-invalid": !!errors[id], "aria-describedby": errors[id] ? `${id}-err` : undefined });

  if (status === "success") {
    return <div role="status" className="bg-olive p-8"><p className="h-display text-4xl">Demande reçue.</p><p className="mt-2">Merci ! Nous revenons vers vous pour discuter de votre projet et préparer un devis.</p></div>;
  }
  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 md:grid-cols-2">
      <Suspense fallback={null}><ParamSync onParam={setService} /></Suspense>
      {!site.formEndpoint && <p role="note" className="border border-brick p-3 text-sm md:col-span-2"><strong>Envoi en ligne non configuré.</strong> Vous pouvez remplir le formulaire, mais la demande ne sera pas transmise automatiquement : elle s&apos;ouvrira dans votre messagerie, ou écrivez à <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.</p>}
      {status === "unconfigured" && <p role="alert" className="bg-olive p-3 md:col-span-2">Votre demande n&apos;a pas été envoyée. <a className="font-medium underline" href={mailto}>Ouvrir un e-mail pré-rempli</a> pour nous l&apos;envoyer.</p>}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <Field id="name" label="Nom complet" error={errors.name}><input {...a("name")} className={inputCls} autoComplete="name" /></Field>
      <Field id="brand" label="Marque / activité" error={errors.brand}><input {...a("brand")} className={inputCls} /></Field>
      <Field id="email" label="E-mail" error={errors.email}><input {...a("email")} type="email" className={inputCls} autoComplete="email" /></Field>
      <Field id="phone" label="WhatsApp ou téléphone" error={errors.phone}><input {...a("phone")} type="tel" className={inputCls} autoComplete="tel" /></Field>
      <Field id="instagram" label="Instagram (optionnel)"><input {...a("instagram")} className={inputCls} placeholder="@" /></Field>
      <Field id="service" label="Service" error={errors.service}>
        <select {...a("service")} value={service} onChange={(e) => setService(e.target.value)} className={inputCls}>
          <option value="">Choisir…</option>{options.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}</select></Field>
      <Field id="budget" label="Budget estimé en DZD (optionnel)"><input {...a("budget")} className={inputCls} inputMode="numeric" /></Field>
      <Field id="date" label="Date de livraison souhaitée (optionnel)"><input {...a("date")} type="date" className={inputCls} /></Field>
      <Field id="language" label="Langue préférée"><select {...a("language")} className={inputCls} defaultValue="Français"><option>Français</option><option>العربية / Darija</option><option>English</option></select></Field>
      <Field id="reference" label="Lien d'inspiration (optionnel)" error={errors.reference}><input {...a("reference")} type="url" className={inputCls} placeholder="https://" /></Field>
      <div className="md:col-span-2"><Field id="message" label="Description du projet" error={errors.message}><textarea {...a("message")} rows={5} className={inputCls} /></Field></div>
      <div className="md:col-span-2">
        <label className="flex gap-3 text-sm"><input type="checkbox" name="consent" value="oui" className="mt-1 h-4 w-4 accent-brick" />J&apos;accepte d&apos;être contacté(e) et que ces informations soient enregistrées pour traiter ma demande.</label>
        {errors.consent && <p role="alert" className="mt-1 text-sm text-brick">{errors.consent}</p>}</div>
      {status === "error" && <p role="alert" className="text-brick md:col-span-2">L&apos;envoi a échoué. Réessayez ou écrivez-nous à {site.email}.</p>}
      <button disabled={status === "loading"} className="label bg-ink px-8 py-4 text-paper hover:bg-brick disabled:opacity-60 md:col-span-2 md:justify-self-start">
        {status === "loading" ? "Envoi…" : "Envoyer la demande ↗"}</button>
    </form>
  );
}
