"use client";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CircleCheck, LoaderCircle, Send, AlertCircle } from "lucide-react";
import { contactSchema, motifs } from "@/lib/contact-schema";
import { cn } from "@/lib/cn";

type Errors = Partial<Record<"nom" | "email" | "objet" | "message" | "consentement" | "form", string>>;

export function ContactForm() {
  const params = useSearchParams();
  const initialMotif = (params.get("motif") ?? "") as keyof typeof motifs | "";
  const [motif, setMotif] = useState<string>(initialMotif in motifs ? initialMotif : "");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const startedAt = useRef<number>(0);
  const successRef = useRef<HTMLDivElement>(null);
  const uid = useId();

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);
  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
  }, [status]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      nom: String(fd.get("nom") ?? ""),
      email: String(fd.get("email") ?? ""),
      objet: String(fd.get("objet") ?? ""),
      motif: String(fd.get("motif") ?? ""),
      message: String(fd.get("message") ?? ""),
      consentement: fd.get("consentement") === "on",
      site_web: String(fd.get("site_web") ?? ""),
      t: startedAt.current,
    };
    const check = contactSchema.safeParse(payload);
    if (!check.success) {
      const errs: Errors = {};
      for (const i of check.error.issues) {
        const k = String(i.path[0]);
        if (k === "site_web" || k === "t") continue;
        const key = k as keyof Errors;
        if (!errs[key]) errs[key] = i.message;
      }
      setErrors(errs);
      const first = Object.keys(errs)[0];
      if (first) document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) {
        setErrors({ ...(j.fields ?? {}), form: j.error ?? "L'envoi a échoué. Merci de réessayer." });
        setStatus("idle");
        return;
      }
      setStatus("sent");
    } catch {
      setErrors({ form: "Connexion impossible. Vérifiez votre réseau et réessayez." });
      setStatus("idle");
    }
  }

  if (status === "sent") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="card flex flex-col items-center p-10 text-center outline-none">
        <span className="flex size-16 items-center justify-center rounded-full bg-green-100 text-green">
          <CircleCheck className="size-8" aria-hidden />
        </span>
        <h2 className="mt-6 text-2xl font-extrabold">Message envoyé, merci !</h2>
        <p className="mt-3 max-w-md leading-relaxed text-muted">
          Votre demande a bien été transmise à l&apos;équipe Eduguide. Nous vous répondrons à l&apos;adresse e-mail indiquée.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 min-h-11 font-bold text-green hover:text-green-700">
          Envoyer un autre message
        </button>
      </div>
    );
  }

  const field = "mt-2 block w-full rounded-xl border bg-white px-4 py-3 text-base text-ink transition placeholder:text-muted/60 focus:border-green focus:ring-4 focus:ring-green/15 focus:outline-none";
  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`${uid}-${k}-err`} className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-red-700">
        <AlertCircle className="size-4" aria-hidden /> {errors[k]}
      </p>
    ) : null;
  const a11y = (k: keyof Errors) => ({
    id: `${uid}-${k}`,
    "aria-invalid": Boolean(errors[k]) || undefined,
    "aria-describedby": errors[k] ? `${uid}-${k}-err` : undefined,
    className: cn(field, errors[k] ? "border-red-400" : "border-line"),
  });

  return (
    <form onSubmit={onSubmit} noValidate className="card p-6 sm:p-10" aria-describedby={`${uid}-req`}>
      <p id={`${uid}-req`} className="text-sm text-muted">Les champs marqués d&apos;un astérisque (<span aria-hidden>*</span><span className="sr-only">astérisque</span>) sont obligatoires.</p>

      {errors.form && (
        <div role="alert" className="mt-5 flex items-start gap-3 rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-800">
          <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden /> {errors.form}
        </div>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-nom`} className="font-bold text-navy">Nom complet *</label>
          <input name="nom" type="text" autoComplete="name" required {...a11y("nom")} />
          {err("nom")}
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className="font-bold text-navy">Adresse e-mail *</label>
          <input name="email" type="email" autoComplete="email" inputMode="email" required {...a11y("email")} />
          {err("email")}
        </div>
        <div>
          <label htmlFor={`${uid}-motif`} className="font-bold text-navy">Motif <span className="font-normal text-muted">(facultatif)</span></label>
          <select
            id={`${uid}-motif`}
            name="motif"
            value={motif}
            onChange={(e) => setMotif(e.target.value)}
            className={cn(field, "border-line")}
          >
            <option value="">Choisir un motif</option>
            {Object.entries(motifs).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${uid}-objet`} className="font-bold text-navy">Objet *</label>
          <input name="objet" type="text" required {...a11y("objet")} />
          {err("objet")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-message`} className="font-bold text-navy">Message *</label>
          <textarea name="message" rows={6} required {...a11y("message")} />
          {err("message")}
        </div>
      </div>

      {/* Champ piège anti-spam : invisible pour les humains */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${uid}-site`}>Ne pas remplir ce champ</label>
        <input id={`${uid}-site`} name="site_web" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-6">
        <label className="flex items-start gap-3 text-sm leading-relaxed text-ink">
          <input
            id={`${uid}-consentement`}
            name="consentement"
            type="checkbox"
            aria-invalid={Boolean(errors.consentement) || undefined}
            aria-describedby={errors.consentement ? `${uid}-consentement-err` : undefined}
            className="mt-0.5 size-5 shrink-0 rounded accent-[#078a50]"
          />
          <span>
            J&apos;accepte que les informations saisies soient utilisées par Eduguide uniquement pour répondre à ma demande.
            Voir la <Link href="/confidentialite" className="font-bold text-green underline underline-offset-4">politique de confidentialité</Link>. *
          </span>
        </label>
        {err("consentement")}
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-btn)] bg-green px-6 font-bold text-white transition hover:bg-green-700 disabled:opacity-70 sm:w-auto"
      >
        {status === "sending" ? (
          <><LoaderCircle className="size-5 animate-spin" aria-hidden /> Envoi en cours…</>
        ) : (
          <><Send className="size-4" aria-hidden /> Envoyer le message</>
        )}
      </button>
    </form>
  );
}
